import { Inject, Injectable, InternalServerErrorException } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import OpenAI from 'openai';
import configuration from 'src/config/configuration';
import { CustomLogger } from 'src/logger/custom-logger.service';

@Injectable()
export class TtsService {
  constructor(
    @Inject(configuration.KEY)
    private readonly config: ConfigType<typeof configuration>,
    private readonly logger: CustomLogger,
  ) {
    this.logger.setContext(TtsService.name);
  }

  async handleTextToSpeech(body: any): Promise<Buffer> {
    try {
      const { text, voice, format } = body;
      const openAI = new OpenAI({ apiKey: this.config.openAI.apiKey });
      const response = await openAI.audio.speech.create({
        model: 'tts-1',
        input: text,
        voice: (voice || 'alloy') as any,
      });

      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      return buffer;
    } catch (error) {
      this.logger.error('Error in handleTextToSpeech:', error);
      throw new InternalServerErrorException({
        error: 'tts_error',
        message: error?.message || 'unknown',
      });
    }
  }
}
