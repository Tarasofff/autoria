import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { TelegramLoggerService } from '../service/telegram/telegram.logger.service';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    const status = exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;

    this.sendTelegramMessage(exception, status, request);

    response.status(status).json({
      error: {
        statusCode: status,
        timestamp: new Date().toISOString(),
        message: exception.toString(),
      },
    });
  }

  async sendTelegramMessage(exception: unknown, status: number, request: any) {
    const exceptionTrace = exception instanceof Error ? exception.stack : '';
    const exceptionMessage = exception instanceof Error ? exception.message : '';
    const exceptionType = exception instanceof Error ? exception.name : '';
    const exceptionToString = exception.toString();
    const telegramMessage = `<b>ExceptionType</b>: ${this.stripTags(exceptionType)}
<b>ExceptionMessage</b>: ${this.stripTags(exceptionMessage)}
<b>ExceptionTrace</b>: ${this.stripTags(exceptionTrace)}
<b>ExceptionToString</b>: ${this.stripTags(exceptionToString)}
<b>StatusCode</b>: ${status}
<b>RequestUrl</b>: ${this.stripTags(request.originalUrl)}
<b>RequestBody</b>: ${this.stripTags(JSON.stringify(request.body))}`;

    TelegramLoggerService.sendMessage(telegramMessage);
  }

  stripTags(text: string) {
    if (typeof text === 'string') {
      return text.replace(/(<([^>]+)>)/gi, '');
    }

    return text;
  }
}
