import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { HumanaAIAuthGuard } from 'src/guards/auth.guard';
import { ChatService } from './chat.service';
import { ChatRequestDto } from './chat.dto';

@ApiTags('Chat')
@Controller('chat')
@UseGuards(HumanaAIAuthGuard)
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  @ApiOperation({ summary: 'Send a message to the chat service' })
  @ApiBody({type: ChatRequestDto})
  @ApiResponse({ status: 201, description: 'Message sent successfully' })
  async handleChat(@Body() body: ChatRequestDto): Promise<void> {
    await this.chatService.handleChatMessage(body);
  }
}
