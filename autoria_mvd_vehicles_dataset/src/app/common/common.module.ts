import { Module } from '@nestjs/common';
import { LoggerService } from './service/console-logger/logger.service';
import { TelegramLoggerService } from './service/telegram/telegram.logger.service';
@Module({
  providers: [LoggerService, TelegramLoggerService],
  exports: [LoggerService, TelegramLoggerService],
})
export class CommonModule {}
