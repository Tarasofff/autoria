import { TelegramLoggerService } from '../telegram/telegram.logger.service';

export class LoggerService {
  error(message: any, trace?: string, context?: string): any {
    TelegramLoggerService.sendMessage({ message, trace });
    console.error(message, trace, context);
  }

  warn(message: any, context?: string): any {
    TelegramLoggerService.sendMessage({ message });
    console.warn(message, context);
  }

  info(message: any) {
    TelegramLoggerService.sendMessage({ message });
  }
}
