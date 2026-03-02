import { AxiosError } from 'axios';
import appConfig from 'src/config/app/app.config';
import axios from 'axios';

export class TelegramLoggerService {
  private static readonly config = appConfig();
  private static readonly botToken = this.config.telegram.botToken;
  private static readonly isProduction: boolean = this.config.env === 'prod';
  private static readonly telegramApiUrl = this.config.telegram.telegramApiUrl;
  private static readonly telegramChatNikName: string = this.config.telegram.botNickName;

  static async sendMessage(message: any, chatType = 'autoria_vin') {
    if (!this.botToken) {
      return;
    }

    if (message instanceof AxiosError) {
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

  private static parseError(exception: AxiosError) {
    const exceptionTrace = exception.stack;
    let data = '';
    if (exception?.response?.data) {
      data = JSON.stringify(exception?.response?.data);
    }
    const exceptionMessage = `${exception.message}\n${data}`;
    const exceptionType = exception.name;
    const exceptionToString = exception.toString();
    return `<b>ExceptionType</b>: ${this.stripTags(exceptionType)}
<b>ExceptionMessage</b>: ${this.stripTags(exceptionMessage)}
<b>ExceptionTrace</b>: ${this.stripTags(exceptionTrace)}
<b>ExceptionToString</b>: ${this.stripTags(exceptionToString)}`;
  }

  private static stripTags(text: string) {
    if (typeof text === 'string') {
      return text.replace(/(<([^>]+)>)/gi, '');
    }

    return text;
  }
}
