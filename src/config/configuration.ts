import { registerAs } from '@nestjs/config';

const env = process.env;

export default registerAs('config', () => ({
  server: {
    port: env.PORT,
    env: env.NODE_ENV,
  },
  swagger: {
    enabled: env.SWAGGER_ENABLED,
  },
  supabase: {
    url: env.SUPABASE_URL,
    anonKey: env.SUPABASE_ANON_KEY,
    serviceRoleKey: env.SUPABASE_SERVICE_ROLE_KEY,
  },
  openAI: {
    apiKey: env.OPENAI_API_KEY,
  },
}));
