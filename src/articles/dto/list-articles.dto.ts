import { IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';

export class ListArticlesDto extends PaginationQueryDto {
  @ApiProperty({
    description: 'Filter by exact author name (case-insensitive)',
    example: 'John Doe',
    required: false
  })
  @IsOptional()
  @IsString()
  author?: string;

  @ApiProperty({
    description: 'Search text in title, content, and summary',
    example: 'artificial intelligence',
    required: false
  })
  @IsOptional()
  @IsString()
  search?: string;
}