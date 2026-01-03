import { Module } from '@nestjs/common';
import { HealthModule } from './health/health.module';
import { SttModule } from './stt/stt.module';
import { TtsModule } from './tts/tts.module';
import { ChatModule } from './chat/chat.module';

@Module({
  imports: [HealthModule, SttModule, TtsModule, ChatModule]
})
export class ApiModule {}
