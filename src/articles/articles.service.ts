import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Article, ArticleDocument } from './schemas/article.schema';
import { Model } from 'mongoose';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { ListArticlesDto } from './dto/list-articles.dto';
import { AiService } from '../ai/ai.service';

@Injectable()
export class ArticlesService {
  constructor(
    @InjectModel(Article.name) private readonly articleModel: Model<ArticleDocument>,
    private readonly aiService: AiService,
  ) {}

  async create(dto: CreateArticleDto) {
    const summaryNeeded = !dto.summary || !dto.summary.trim();
    let summary = dto.summary?.trim() || '';
    if (summaryNeeded) {
      summary = await this.aiService.generateSummary(dto.title, dto.content);
    }

    const created = await this.articleModel.create({
      ...dto,
      summary,
      tags: dto.tags ?? [],
    });
    return created;
  }

  async findAll(query: ListArticlesDto) {
    const limit = query.limit ?? 10;
    const page = query.page ?? 1;
    const skip = (page - 1) * limit;

    const filter: any = { isDeleted: { $ne: true } };

    if (query.author) {
      filter.author = { $regex: `^${query.author}$`, $options: 'i' };
    }

    if (query.search) {
      filter.$or = [
        { title: { $regex: query.search, $options: 'i' } },
        { content: { $regex: query.search, $options: 'i' } },
        { summary: { $regex: query.search, $options: 'i' } },
      ];
    }

    const [items, total] = await Promise.all([
      this.articleModel
        .find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean()
        .exec(),
      this.articleModel.countDocuments(filter).exec(),
    ]);

    return {
      data: items,
      meta: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const article = await this.articleModel.findOne({ _id: id, isDeleted: { $ne: true } }).lean().exec();
    if (!article) throw new NotFoundException('Article not found');
    return article;
  }

  async update(id: string, dto: UpdateArticleDto) {
    const article = await this.articleModel.findOne({ _id: id, isDeleted: { $ne: true } }).exec();
    if (!article) throw new NotFoundException('Article not found');

    Object.assign(article, dto);
    await article.save();
    return article;
  }

  async remove(id: string) {
    const article = await this.articleModel.findOne({ _id: id, isDeleted: { $ne: true } }).exec();
    if (!article) throw new NotFoundException('Article not found');

    article.isDeleted = true;
    await article.save();
    return { message: 'Article deleted successfully' };
  }

  async findByIdForValidation(id: string) {
    return this.articleModel.findOne({ _id: id, isDeleted: { $ne: true } }).lean().exec();
  }
}