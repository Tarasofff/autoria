import { Module } from '@nestjs/common';
import { LoggerService } from './service/logger/logger.service';
import { TelegramLoggerService } from './service/telegram/telegram.logger.service';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [HttpModule],
  providers: [TelegramLoggerService, LoggerService],
  exports: [HttpModule, TelegramLoggerService, LoggerService],
})
export class CommonModule {}
