import { IsArray, IsOptional, IsString, Matches, MaxLength, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsString()
  @MinLength(3)
  @MaxLength(30)
  @Matches(/^[a-zA-Z0-9_]+$/, { message: 'username must be alphanumeric with underscores' })
  username: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  interests?: string[];
}