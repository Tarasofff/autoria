import axios from "axios";
import { TextConverter } from "../converter/textConverter";
import dotenv from "dotenv";
import path from "path";
dotenv.config({
  path: path.resolve("../environments/.env")
});

export class TelegramLogger {
  private static readonly botToken: string = process.env.TELEGRAM_TOKEN;
  private static readonly isProduction: boolean = process.env.ENV === "prod";
  private static readonly telegramApiUrl: string = process.env.TELEGRAM_API_URL;
  private static readonly telegramChatNikName: string =
    process.env.TELEGRAM_CHAT_NAME;

  static async sendMessage(message: any, chatType = "ad_parser") {
    if (!this.botToken || !this.telegramApiUrl || !this.telegramChatNikName)
      return;

    if (message instanceof Error) message = this.parseError(message);

    const params = {
      bot_nickname: this.telegramChatNikName,
      text: `[${chatType}] ~ ${message}`,
      token: this.botToken
    };
    axios.get(
      `${this.telegramApiUrl}${new URLSearchParams(params).toString()}`
    );
    // .catch((e) => console.log(e?.response?.statusText || e));
  }

  private static parseError(exception: Error) {
    const exceptionTrace = exception.stack;
    const exceptionMessage = exception.message;
    const exceptionType = exception.name;
    const exceptionToString = exception.toString();
    return `<b>ExceptionType</b>: ${TextConverter.stripTags(exceptionType)}
<b>ExceptionMessage</b>: ${TextConverter.stripTags(exceptionMessage)}
<b>ExceptionTrace</b>: ${TextConverter.stripTags(exceptionTrace)}
<b>ExceptionToString</b>: ${TextConverter.stripTags(exceptionToString)}`;
  }
}
