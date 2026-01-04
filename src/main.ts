import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { ConfigService } from '@nestjs/config';
import { VersioningType } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as K from 'src/common/constants';
import { CustomLogger } from './logger/custom-logger.service';
import { SuccessResponseInterceptor } from './interceptors/success-response.interceptor';
import { name, description, version } from 'package.json';
import { useRequestLogging } from './middlewares/request-logger.middleware';
import multipart from '@fastify/multipart';

const logger = new CustomLogger('Main');

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter({ bodyLimit: K.MAX_JSON_REQUEST_SIZE }),
    { rawBody: true },
  );
  await app.register(multipart, {
    limits: {
      fileSize: 10 * 1024 * 1024, // 10 MB
      files: 5,
    },
  });

  useRequestLogging(app);
  app.useLogger(logger);
  app.useGlobalInterceptors(new SuccessResponseInterceptor());

  const config = app.get<ConfigService>(ConfigService);
  const env = config.get<string>('config.server.env');
  const port: number =
    config.get<number>('config.server.port') || K.DEFAULT_PORT;
  const swaggerEnabled = config.get<string>('config.swagger.enabled');

  // CORS configuration
  app.enableCors({
    origin: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: false,
    allowedHeaders:
      'Content-Type, Accept, Authorization, X-Requested-With, X-Session-Id',
  });

  app.enableVersioning({ type: VersioningType.URI });

  // Swagger configuration
  if (swaggerEnabled === 'true' && env === 'local') {
    const options = new DocumentBuilder()
      .setTitle(name)
      .setDescription(`${description}\nRunning on ${env} Mode`)
      .setVersion(version)
      .build();
    const document = SwaggerModule.createDocument(app, options);
    SwaggerModule.setup('docs', app, document);
  }

  await app.listen(port, '0.0.0.0');
  logger.log(`Listening on port ${port}, running in ${env} environment`);
}

bootstrap().catch((err) => {
  // Log the error and exit the process
  logger.error('Bootstrap failed:', err);
  process.exit(1);
});
