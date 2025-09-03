import { Body, Controller, Post } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { InteractionsService } from './interactions.service';
import { CreateInteractionDto } from './dto/create-interaction.dto';

@ApiTags('interactions')
@Controller('interactions')
export class InteractionsController {
  constructor(private readonly interactionsService: InteractionsService) {}

  @Post()
  @ApiOperation({ summary: 'Record user interaction with article' })
  @ApiResponse({ status: 201, description: 'Interaction recorded successfully' })
  @ApiResponse({ status: 404, description: 'User or article not found' })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  async record(@Body() dto: CreateInteractionDto) {
    return this.interactionsService.record(dto);
  }
}