import { plainToInstance } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  validateSync,
} from 'class-validator';
import { AiProvider } from '../common/enums/ai-provider.enum';

class EnvironmentVariables {
  @IsInt()
  PORT: number = 3000; // default port

  @IsString()
  @IsNotEmpty()
  NODE_ENV: string = 'development'; // default environment

  @IsString()
  @IsNotEmpty()
  MONGO_URI: string;

  @IsEnum(AiProvider)
  @IsOptional()
  AI_PROVIDER: AiProvider = AiProvider.EXTRACTIVE; // default summarizer

  @IsString()
  @IsOptional()
  OPENAI_API_KEY?: string;

  @IsString()
  @IsOptional()
  HUGGINGFACE_API_KEY?: string;
}

export function validateEnvironmentVariables(
  config: Record<string, unknown>,
) {
  const validatedConfig = plainToInstance(EnvironmentVariables, config, {
    enableImplicitConversion: true,
  });

  const errors = validateSync(validatedConfig, {
    skipMissingProperties: false,
  });

  if (errors.length > 0) {
    throw new Error(errors.toString());
  }

  return validatedConfig;
}