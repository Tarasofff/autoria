import { NestFactory } from "@nestjs/core";
import { json } from "express";
import { AppModule } from "./app/app.module";
import { AllExceptionsFilter } from "./infrastructure/exception/allExceptionsFilter";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {});
  app.enableCors();
  app.useGlobalFilters(new AllExceptionsFilter());
  app.use(json({ limit: "50mb" }));

  await app.listen(3000);
}

bootstrap();
