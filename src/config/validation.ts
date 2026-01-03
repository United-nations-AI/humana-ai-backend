import * as Joi from 'joi';
import * as K from 'src/common/constants';

export default Joi.object({
  // Server
  PORT: Joi.number().default(K.DEFAULT_PORT),
  NODE_ENV: Joi.string()
    .valid(...K.NODE_ENVIRONMENTS)
    .default(K.NODE_ENVIRONMENTS[0]),

  // Logger
  LOGGER_LEVEL: Joi.string()
    .valid(...K.LOGGER_LEVELS)
    .default(K.LOGGER_LEVELS[0]),
  PRETTY_PRINT_LOG: Joi.boolean().default('false'),

  // Swagger
  SWAGGER_ENABLED: Joi.string().valid('true', 'false').default('false'),

  // Supabase
  SUPABASE_URL: Joi.string().uri().required(),
  SUPABASE_ANON_KEY: Joi.string().required(),
  SUPABASE_SERVICE_ROLE_KEY: Joi.string().required(),

  // OpenAI
  OPENAI_API_KEY: Joi.string().required(),
});
