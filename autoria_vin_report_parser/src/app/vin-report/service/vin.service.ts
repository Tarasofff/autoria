import { Injectable, OnModuleInit } from '@nestjs/common';
import { QueueObject, queue } from 'async';
import { TelegramLoggerService } from '../../common/service/telegram/telegram.logger.service';
import { CheckVinPayload, SendResultPayload } from 'src/libs/types';
import { HttpService } from 'nestjs-http-promise';
import { PuppeteerClientService } from 'src/app/puppeteer/service/puppeteer.client.service';

@Injectable()
export class VinService implements OnModuleInit {
  private queue: QueueObject<CheckVinPayload>;

  constructor(
    private readonly httpService: HttpService,
    private readonly browser: PuppeteerClientService,
  ) {}

  addTask(data: CheckVinPayload): void {
    this.queue.push(data);
  }

  async onModuleInit() {
    this.queue = queue(async (payload) => {
      await this.process(payload);
    }, 5);

    this.queue.error(async (error, payload) => {
      error.message = `Autoria vin report parser onModuleInit${error.message}\nPayload: ${JSON.stringify(payload)}`;
      TelegramLoggerService.sendMessage(error);
    });
  }

  private async process(data: CheckVinPayload): Promise<void> {
    const page = await this.browser.newPage();

    try {
      const url = `https://auto.ria.com/uk/check_selection/${data.siteId}`;

      await page.goto(url, {
        waitUntil: 'networkidle0',
        timeout: 0,
      });

      await page.waitForTimeout(3000);
    } catch (e) {
      if (typeof e.message === 'string' && e.message.indexOf('Navigation timeout') === -1) {
        TelegramLoggerService.sendMessage(
          `Autoria vin report parser process${e.message}\nPayload: ${JSON.stringify(data)}`,
        );
      }
    }

    let vin = null;

    try {
      vin = await page?.evaluate(() => {
        const globalWindow = window as any;
        if (
          globalWindow.__INITIAL_STATE__ &&
          globalWindow.__INITIAL_STATE__.others &&
          globalWindow.__INITIAL_STATE__.others.autotest &&
          globalWindow.__INITIAL_STATE__.others.autotest.usaReportsExist &&
          globalWindow.__INITIAL_STATE__.others.autotest.usaReportsExist.vin
        ) {
          return globalWindow.__INITIAL_STATE__.others.autotest.usaReportsExist.vin;
        }
        return null;
      });
    } catch (e) {}

    this.sendResult({
      siteId: data.siteId,
      vin: vin || null,
    });

    await page?.close();
  }

  private async sendResult(payload: SendResultPayload): Promise<void> {
    try {
      const url = `http://136.243.142.25:9091/api/car/update/vin-by-autoria`;
      await this.httpService.axiosRef.post(url, payload);
      console.log(`[${new Date()}]SEND RESULT:`, payload)
    } catch (e) {
      TelegramLoggerService.sendMessage(`Autoria vin report parser sendResult failed: ${e.message}`);
    }
  }
}
