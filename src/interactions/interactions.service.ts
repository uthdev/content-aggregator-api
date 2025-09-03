import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Interaction, InteractionDocument } from './schemas/interaction.schema';
import { Model, Types } from 'mongoose';
import { CreateInteractionDto } from './dto/create-interaction.dto';
import { UsersService } from '../users/users.service';
import { ArticlesService } from '../articles/articles.service';

@Injectable()
export class InteractionsService {
  constructor(
    @InjectModel(Interaction.name) private readonly interactionModel: Model<InteractionDocument>,
    private readonly usersService: UsersService,
    private readonly articlesService: ArticlesService,
  ) {}

  async record(dto: CreateInteractionDto) {
    // Validate that either userId or username is provided
    if (!dto.userId && !dto.username) {
      throw new BadRequestException('Either userId or username must be provided');
    }

    // Find user by userId or username
    let user;
    if (dto.userId) {
      user = await this.usersService.findById(dto.userId);
    } else if (dto.username) {
      user = await this.usersService.findByUsername(dto.username);
    }

    if (!user) throw new NotFoundException('User not found');

    // Validate article exists
    const article = await this.articlesService.findByIdForValidation(dto.articleId);
    if (!article) throw new NotFoundException('Article not found');

    // Create interaction using the found user's _id
    const userId = new Types.ObjectId(user._id);
    const articleId = new Types.ObjectId(dto.articleId);

    const interaction = await this.interactionModel.create({
      user: userId,
      article: articleId,
      interactionType: dto.interactionType,
    });

    return interaction;
  }
}