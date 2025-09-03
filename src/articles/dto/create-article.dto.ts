import { IsArray, IsOptional, IsString, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateArticleDto {
  @ApiProperty({
    description: 'Article title',
    example: 'The Future of Artificial Intelligence',
    maxLength: 280
  })
  @IsString()
  @MaxLength(280)
  title: string;

  @ApiProperty({
    description: 'Article content',
    example: 'Artificial intelligence is rapidly transforming industries across the globe. From healthcare to finance, AI technologies are enabling unprecedented levels of automation and insight. Machine learning algorithms can now process vast amounts of data to identify patterns that humans might miss.'
  })
  @IsString()
  content: string;

  @ApiProperty({
    description: 'Article author name',
    example: 'John Doe',
    maxLength: 100
  })
  @IsString()
  @MaxLength(100)
  author: string;

  @ApiProperty({
    description: 'Article summary (auto-generated if empty)',
    example: 'AI is transforming industries through automation and insights, with ML processing data to find patterns.',
    required: false,
    maxLength: 500
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  summary?: string;

  @ApiProperty({
    description: 'Article tags',
    example: ['AI', 'Technology', 'Future', 'Machine Learning'],
    required: false,
    type: [String]
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];
}