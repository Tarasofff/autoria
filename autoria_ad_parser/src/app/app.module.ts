import { Module } from "@nestjs/common";
import { CommandModule } from "nestjs-command";
import { ScheduleModule } from "@nestjs/schedule";

import { DatabaseModule } from "../infrastructure/db/database.module";
import { TelegramLogger } from "../infrastructure/logger/telegramLogger";
import { AppController } from "./controller/app.controller";
import { ParserModule } from "../context/parser/parser.module";

@Module({
  imports: [
    ScheduleModule.forRoot(),
    DatabaseModule,

    ParserModule,
    CommandModule,
    TelegramLogger
  ],
  controllers: [AppController]
})
export class AppModule {}
