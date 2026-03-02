import { NestFactory } from '@nestjs/core';
import { json } from 'express';
import { AppModule } from './app/app.module';
import { LoggerService } from './app/common/service/logger/logger.service';
import { AllExceptionsFilter } from './app/common/exception/all.exception.filter';
import { INestApplication } from '@nestjs/common';

const setupNestApp = (app: INestApplication) => {
  app.enableCors();
  app.useGlobalFilters(new AllExceptionsFilter());

  app.use(json({ limit: '10mb' }));
};

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: new LoggerService(),
  });

  setupNestApp(app);

  await app.listen(3003);
}

bootstrap();
