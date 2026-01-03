import { ApiProperty } from '@nestjs/swagger';

enum MessageRole {
  USER = 'user',
  ASSISTANT = 'assistant',
  SYSTEM = 'system',
}

export const languageMap: Record<string, string> = {
  en: 'English',
  es: 'Spanish',
  fr: 'French',
  ar: 'Arabic',
  ru: 'Russian',
  it: 'Italian',
  ml: 'Malayalam',
  hi: 'Hindi',
  sw: 'Swahili',
};

class MessageDto {
  @ApiProperty({
    description: 'Role of the message sender',
    example: MessageRole.USER,
  })
  role: MessageRole;

  @ApiProperty({
    description: 'Content of the message',
    example: 'Tell me about UN',
  })
  content: string;

  @ApiProperty({
    description: 'Language of the message',
    example: languageMap.en,
    enum: Object.keys(languageMap),
  })
  language: string;
}

export class ChatRequestDto {
  @ApiProperty({ type: MessageDto, description: 'Chat message' })
  message: MessageDto;
}

export class ChatResponseDto {
  @ApiProperty({
    description: 'Response message from the assistant',
    example: 'The United Nations (UN) is an international organization...',
  })
  message: string;
}
