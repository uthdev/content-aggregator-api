import { IsEnum, IsMongoId, IsString } from 'class-validator';
import { InteractionType } from '../../common/enums/interaction-type.enum';

export class CreateInteractionDto {
  @IsString()
  @IsMongoId()
  user_id: string;

  @IsString()
  @IsMongoId()
  article_id: string;

  @IsEnum(InteractionType)
  interaction_type: InteractionType;
}