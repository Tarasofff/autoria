import axios from 'axios';
import appConfig from 'src/config/app/app.config';
import { stripTags } from 'src/libs/helpers';

export class TelegramLoggerService {
  private static readonly config = appConfig();
  private static readonly botToken: string = this.config.telegram.botToken;
  private static readonly isProduction: boolean = this.config.env === 'prod';
  private static readonly telegramApiUrl = this.config.telegram.telegramApiUrl;
  private static readonly telegramChatNikName: string = this.config.telegram.botNickName;

  static async sendMessage(message: any, chatType = 'main') {
    if (!this.botToken) {
      return;
    }

    if (message instanceof Error) {
      message = this.parseError(message);
    }

    const params = {
      bot_nickname: this.telegramChatNikName,
      text: `[${chatType}] ~ ${message}`,
      token: this.botToken,
    };
    axios
      .get(`${this.telegramApiUrl}${new URLSearchParams(params).toString()}`)
      .catch((e) => console.log(e?.response?.statusText || e));
  }

  private static parseError(exception: Error) {
    const exceptionTrace = exception.stack;
    const exceptionMessage = exception.message;
    const exceptionType = exception.name;
    const exceptionToString = exception.toString();
    return `<b>ExceptionType</b>: ${stripTags(exceptionType)}
<b>ExceptionMessage</b>: ${stripTags(exceptionMessage)}
<b>ExceptionTrace</b>: ${stripTags(exceptionTrace)}
<b>ExceptionToString</b>: ${stripTags(exceptionToString)}`;
  }
}
