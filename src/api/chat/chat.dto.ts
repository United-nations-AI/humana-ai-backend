import { ApiProperty } from '@nestjs/swagger';

export type MessageRole = 'user' | 'assistant' | 'system';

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

export class ChatMessageDto {
  @ApiProperty({ example: 'user' })
  role: MessageRole;

  @ApiProperty({ example: 'Hello' })
  content: string;
}

export class ChatRequestDto {
  @ApiProperty({ type: [ChatMessageDto] })
  message: ChatMessageDto[];

  @ApiProperty({ required: false })
  language?: string;
}

export class ChatResponseDto {
  @ApiProperty({
    description: 'Response message from the assistant',
    example: 'The United Nations (UN) is an international organization...',
  })
  message: string;
}
