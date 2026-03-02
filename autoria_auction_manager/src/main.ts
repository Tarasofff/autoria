import { NestFactory } from '@nestjs/core';
import { json } from 'express';
import { AllExceptionsFilter } from './app/common/exception/all.exceptions.filter';
import { AppModule } from './app/app.module';
import { ValidationPipe } from './app/common/pipes/validation/validation.pipe';
import { INestApplication } from '@nestjs/common';

const setupNestApp = (app: INestApplication) => {
  app.enableCors();
  app.useGlobalFilters(new AllExceptionsFilter());
  app.useGlobalPipes(new ValidationPipe());
  app.use(json({ limit: '50mb' }));
};

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {});

  setupNestApp(app);

  await app.listen(3001);
}

bootstrap();
