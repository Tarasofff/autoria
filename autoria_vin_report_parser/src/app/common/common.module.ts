import { Module } from '@nestjs/common';
import { LoggerService } from './service/logger/logger.service';
import { TelegramLoggerService } from './service/telegram/telegram.logger.service';
import { HttpModule } from 'nestjs-http-promise';

@Module({
  imports: [HttpModule],
  providers: [LoggerService, TelegramLoggerService],
  exports: [HttpModule, LoggerService, TelegramLoggerService],
})
export class CommonModule {}
