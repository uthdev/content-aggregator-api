import { IsEnum, IsMongoId, IsString, IsOptional, ValidateIf, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { InteractionType } from '../../common/enums/interaction-type.enum';

export class CreateInteractionDto {
  @ApiProperty({
    description: 'MongoDB ObjectId of the user (use either userId or username)',
    example: '507f1f77bcf86cd799439011',
    required: false
  })
  @IsOptional()
  @IsString()
  @IsMongoId()
  userId?: string;

  @ApiProperty({
    description: 'Username of the user (use either userId or username)',
    example: 'johndoe123',
    required: false
  })
  @IsOptional()
  @IsString()
  username?: string;

  @ApiProperty({
    description: 'MongoDB ObjectId of the article',
    example: '507f1f77bcf86cd799439012'
  })
  @IsString()
  @IsMongoId()
  articleId: string;

  @ApiProperty({
    description: 'Type of interaction',
    example: 'like',
    enum: InteractionType
  })
  @IsEnum(InteractionType)
  interactionType: InteractionType;

  @ValidateIf(o => !o.userId && !o.username)
  @IsNotEmpty({ message: 'Either userId or username must be provided' })
  _userValidation?: any;
}