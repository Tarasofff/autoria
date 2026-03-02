import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus
} from "@nestjs/common";
import { TelegramLogger } from "../logger/telegramLogger";
import { TextConverter } from "../converter/textConverter";

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;

    this.sendTelegramMessage(exception, status, request);
    console.error(exception, status, request);

    response.status(status).json({
      error: {
        statusCode: status,
        timestamp: new Date().toISOString(),
        message: exception.toString()
      }
    });
  }

  async sendTelegramMessage(exception: unknown, status: number, request: any) {
    const exceptionTrace = exception instanceof Error ? exception.stack : "";
    const exceptionMessage =
      exception instanceof Error ? exception.message : "";
    const exceptionType = exception instanceof Error ? exception.name : "";
    const exceptionToString = exception.toString();
    let requestBody = `${JSON.stringify(request.body)}`;
    if (requestBody.length > 2000) {
      requestBody = "requestBodyTooLong";
    }
    const telegramMessage = `<b>ExceptionType</b>: ${TextConverter.stripTags(
      exceptionType
    )}
<b>ExceptionMessage</b>: ${TextConverter.stripTags(exceptionMessage)}
<b>ExceptionTrace</b>: ${TextConverter.stripTags(exceptionTrace)}
<b>ExceptionToString</b>: ${TextConverter.stripTags(exceptionToString)}
<b>StatusCode</b>: ${status}
<b>RequestUrl</b>: ${request.originalUrl}
<b>RequestBody</b>: ${TextConverter.stripTags(requestBody)}`;

    TelegramLogger.sendMessage(telegramMessage);
  }
}
