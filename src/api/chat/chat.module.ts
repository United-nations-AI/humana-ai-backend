import { Module } from '@nestjs/common';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';
import { SupabaseJwtStrategy } from 'src/supabase-jwt/supabase-jwt.strategy';
import { CommonModule } from 'src/common/common.module';

@Module({
  imports: [CommonModule],
  controllers: [ChatController],
  providers: [ChatService, SupabaseJwtStrategy],
})
export class ChatModule {}
