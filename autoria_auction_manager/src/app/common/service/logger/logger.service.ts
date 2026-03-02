import { Logger } from '@nestjs/common';
import { TelegramLoggerService } from '../telegram/telegram.logger.service';

export class LoggerService extends Logger {
  error(message: any, trace?: string, context?: string): any {
    TelegramLoggerService.sendMessage({ message, trace });
    super.error(message, trace, context);
  }

  warn(message: any, context?: string): any {
    TelegramLoggerService.sendMessage({ message });
    super.warn(message, context);
  }

  info(message: any) {
    TelegramLoggerService.sendMessage({ message });
  }
}
