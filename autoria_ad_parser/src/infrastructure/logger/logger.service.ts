import { Logger } from "@nestjs/common";
import { TelegramLogger } from "./telegramLogger";

export class LoggerService extends Logger {
  static error(message: any, trace?: string, context?: string): any {
    TelegramLogger.sendMessage(message);
    super.error(message, trace, context);
  }

  static warn(message: any, context?: string): any {
    TelegramLogger.sendMessage(message);
    super.warn(message, context);
  }

  static info(message: any) {
    TelegramLogger.sendMessage(message);
  }
}
