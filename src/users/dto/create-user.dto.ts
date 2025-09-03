import { IsArray, IsOptional, IsString, Matches, MaxLength, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({
    description: 'Unique username (alphanumeric and underscores only)',
    example: 'johndoe123',
    minLength: 3,
    maxLength: 30,
    pattern: '^[a-zA-Z0-9_]+$'
  })
  @IsString()
  @MinLength(3)
  @MaxLength(30)
  @Matches(/^[a-zA-Z0-9_]+$/, { message: 'username must be alphanumeric with underscores' })
  username: string;

  @ApiProperty({
    description: 'User interests/topics',
    example: ['technology', 'artificial intelligence', 'programming', 'science'],
    required: false,
    type: [String]
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  interests?: string[];
}