import { Body, Controller, Get, Param, Post, Put, Delete, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { ArticlesService } from './articles.service';
import { CreateArticleDto } from './dto/create-article.dto';
import { UpdateArticleDto } from './dto/update-article.dto';
import { ListArticlesDto } from './dto/list-articles.dto';
import { GetArticleDto } from './dto/get-article.dto';

@ApiTags('articles')
@Controller('articles')
export class ArticlesController {
  constructor(private readonly articlesService: ArticlesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new article' })
  @ApiResponse({ status: 201, description: 'Article created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  async create(@Body() dto: CreateArticleDto) {
    return this.articlesService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get paginated list of articles' })
  @ApiResponse({ status: 200, description: 'Articles retrieved successfully' })
  async findAll(@Query() query: ListArticlesDto) {
    return this.articlesService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get article by ID' })
  @ApiParam({ name: 'id', description: 'MongoDB ObjectId of the article', example: '507f1f77bcf86cd799439011' })
  @ApiResponse({ status: 200, description: 'Article found' })
  @ApiResponse({ status: 404, description: 'Article not found' })
  @ApiResponse({ status: 400, description: 'Invalid article ID format' })
  async findOne(@Param() params: GetArticleDto) {
    return this.articlesService.findOne(params.id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update article by ID' })
  @ApiParam({ name: 'id', description: 'MongoDB ObjectId of the article', example: '507f1f77bcf86cd799439011' })
  @ApiResponse({ status: 200, description: 'Article updated successfully' })
  @ApiResponse({ status: 404, description: 'Article not found' })
  @ApiResponse({ status: 400, description: 'Invalid input data or article ID format' })
  async update(@Param() params: GetArticleDto, @Body() dto: UpdateArticleDto) {
    return this.articlesService.update(params.id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Soft delete article by ID' })
  @ApiParam({ name: 'id', description: 'MongoDB ObjectId of the article', example: '507f1f77bcf86cd799439011' })
  @ApiResponse({ status: 200, description: 'Article deleted successfully' })
  @ApiResponse({ status: 404, description: 'Article not found' })
  @ApiResponse({ status: 400, description: 'Invalid article ID format' })
  async remove(@Param() params: GetArticleDto) {
    return this.articlesService.remove(params.id);
  }
}