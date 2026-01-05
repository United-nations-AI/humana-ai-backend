import { Inject, Injectable } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import configuration from 'src/config/configuration';
import { CustomLogger } from 'src/logger/custom-logger.service';
import { ChatRequestDto, languageMap } from './chat.dto';
import OpenAI from 'openai';
import { ChatCompletionMessageParam } from 'openai/resources';

@Injectable()
export class ChatService {
  constructor(
    @Inject(configuration.KEY)
    private readonly config: ConfigType<typeof configuration>,
    private readonly logger: CustomLogger,
  ) {
    this.logger.setContext(ChatService.name);
  }

  async handleChatMessage(body: ChatRequestDto): Promise<string> {
    const { message, language } = body;

    const openai = new OpenAI({
      apiKey: this.config.openAI.apiKey,
    });

    const languageName = language
      ? languageMap[language] || language
      : "the user's language";

    const systemPrompt = `You are Humana, a helpful human rights assistant from the AIHRP... Reply in ${languageName}.`;

    const messages: ChatCompletionMessageParam[] = [
      { role: 'system', content: systemPrompt },
      ...message.map((m) => ({
        role: m.role,
        content: m.content,
      })),
    ];

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages,
      temperature: 0.3,
      max_tokens: 1000,
    });

    const reply = completion.choices[0]?.message?.content || '';

    return reply;
  }
}
