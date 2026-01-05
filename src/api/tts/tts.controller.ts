import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { HumanaAIAuthGuard } from 'src/guards/auth.guard';
import { TtsService } from './tts.service';

@ApiTags('Text To Speech')
@Controller('tts')
@UseGuards(HumanaAIAuthGuard)
export class TtsController {
  constructor(private readonly ttsService: TtsService) {}

  @Post()
  @ApiOperation({ summary: 'Convert text to speech' })
  @ApiBody({ type: '' })
  @ApiResponse({ status: 200, description: 'Message sent successfully' })
  async handleTextToSpeech(@Body() body) {
    return this.ttsService.handleTextToSpeech(body);
  }
}
