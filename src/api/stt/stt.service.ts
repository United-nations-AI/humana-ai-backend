import {
  BadRequestException,
  Inject,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import type { FastifyRequest } from 'fastify';
import OpenAI from 'openai';
import configuration from 'src/config/configuration';
import { CustomLogger } from 'src/logger/custom-logger.service';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { pipeline } from 'node:stream';
import { randomUUID } from 'node:crypto';

@Injectable()
export class SttService {
  private readonly openAI;

  constructor(
    @Inject(configuration.KEY)
    private readonly config: ConfigType<typeof configuration>,
    private readonly logger: CustomLogger,
  ) {
    this.logger.setContext(SttService.name);
    this.openAI = new OpenAI({ apiKey: this.config.openAI.apiKey });
  }

  async handleSpeechToText(req: FastifyRequest): Promise<any> {
    try {
      const file = await req.file();

      if (!file) {
        throw new BadRequestException('No file uploaded');
      }

      const allowedTypes = [
        'audio/mpeg',
        'audio/wav',
        'audio/webm',
        'audio/ogg',
        'audio/mp4',
        'audio/x-m4a',
      ];

      if (!allowedTypes.includes(file.mimetype)) {
        throw new BadRequestException('unsupported_audio_type');
      }

      // ✅ Save to temp file (best for OpenAI SDK)
      const uploadDir = path.join(process.cwd(), 'tmp', 'audio');
      await fs.promises.mkdir(uploadDir, { recursive: true });

      const ext = path.extname(file.filename) || '.webm';
      const tempFilename = `${randomUUID()}${ext}`;
      const filePath = path.join(uploadDir, tempFilename);

      await pipeline(file.file, fs.createWriteStream(filePath));

      // ✅ Send to OpenAI Whisper
      const transcription = await this.openAI.audio.transcriptions.create({
        file: fs.createReadStream(filePath),
        model: 'whisper-1',
      });

      // ✅ Cleanup
      await fs.promises.unlink(filePath);

      return {
        text: transcription.text || '',
      };
    } catch (error) {
      this.logger.error('STT Error: ', error);
      throw new InternalServerErrorException({error: 'whisper_error', message: error?.message});
    }
  }
}
