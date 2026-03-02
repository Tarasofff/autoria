import { NestFactory } from "@nestjs/core";
import { CommandModule, CommandService } from "nestjs-command";
import { AppModule } from "./app/app.module";

(async () => {
  try {
    const app = await NestFactory.createApplicationContext(AppModule, {
      logger: true
    });
    app
      .select(CommandModule)
      .get(CommandService)
      .exec();
  } catch (e) {
    console.log(e);
  }
})();
