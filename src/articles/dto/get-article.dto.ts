import { IsMongoId } from 'class-validator';

export class GetArticleDto {
  @IsMongoId()
  id: string;
}