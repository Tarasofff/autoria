import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { INestApplication } from '@nestjs/common';
import { DatasetService } from './app/dataset/service/dataset/dataset.service';

const run = (app: INestApplication) => {
  const datasetService = app.get<DatasetService>(DatasetService);

  datasetService.onApplicationRun();
};

const setupNestApp = (app: INestApplication) => {
  app.enableCors();
  app.setGlobalPrefix('mvd');
};

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  setupNestApp(app);

  await app.listen(3002);

  run(app);
}

bootstrap();
