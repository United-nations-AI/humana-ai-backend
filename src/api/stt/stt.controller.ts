import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { HumanaAIAuthGuard } from 'src/guards/auth.guard';
import { SttService } from './stt.service';
import type { FastifyRequest } from 'fastify';

@ApiTags('Speech To Text')
@Controller('stt')
@UseGuards(HumanaAIAuthGuard)
export class SttController {
  constructor(private readonly sttService: SttService) {}

  @Post()
  @ApiOperation({ summary: 'Send a message to the chat service' })
  @ApiBody({ type: '' })
  @ApiResponse({ status: 201, description: 'Message sent successfully' })
  async handleSpeechToText(@Req() req: FastifyRequest) {
    return this.sttService.handleSpeechToText(req);
  }
}
