import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Article, ArticleDocument } from './schemas/article.schema';
import { Model } from 'mongoose';
import { CreateArticleDto } from './dto/create-article.dto';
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

    const [items, total] = await Promise.all([
      this.articleModel
        .find()
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean()
        .exec(),
      this.articleModel.countDocuments().exec(),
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
    const article = await this.articleModel.findById(id).lean().exec();
    if (!article) throw new NotFoundException('Article not found');
    return article;
  }
}