import { Inject, Injectable } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import configuration from 'src/config/configuration';
import { CustomLogger } from 'src/logger/custom-logger.service';
import { ChatRequestDto, languageMap } from './chat.dto';
import OpenAI from 'openai';

@Injectable()
export class ChatService {
  constructor(
    @Inject(configuration.KEY)
    private readonly config: ConfigType<typeof configuration>,
    private readonly logger: CustomLogger,
  ) {
    this.logger.setContext(ChatService.name);
  }

  async handleChatMessage(body: ChatRequestDto): Promise<void> {
    const { message } = body;
    const { content, language, role } = message;

    this.logger.log('Handling chat message: ', content);

    const openai = new OpenAI({ apiKey: this.config.openAI.apiKey });

    const languageName = language
      ? languageMap[language] || language
      : "the user's language";

    const systemPrompt = `You are Humana, a helpful human rights assistant from the AIHRP (Artificial Intelligence for Human Rights Advocacy and Analysis Program) platform. 
Reply in ${languageName}. Keep responses clear and actionable.
Focus on providing accurate information about human rights, protections, and resources.
When a user shares a document or file content, carefully analyze it and provide relevant insights, summaries, or answers to their questions based on the document content.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [{ role: 'system', content: systemPrompt }, ...message],
      temperature: 0.3,
      max_tokens: 1000,
    });
  }
}
