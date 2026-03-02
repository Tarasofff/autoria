import { Injectable } from "@nestjs/common";
import { Cron, CronExpression } from "@nestjs/schedule";
import dotenv from "dotenv";
import path from "path";
dotenv.config({
  path: path.resolve("../environments/.env")
});
import { TelegramLogger } from "../../infrastructure/logger/telegramLogger";
import { RabbitMQConfig } from "./queue/constants";
import { QueueMetadata } from "../../infrastructure/QueueMetadata";
import { CrawlerQueueManager } from "./queue/crawlerQueueManager";
import { QueueManager } from "../../infrastructure/queueManager";
import { TimeService } from "../../infrastructure/timeService";

@Injectable()
export class ParserObserverService {
  // 30 min
  private readonly timeout = 30 * 60 * 1000;

  constructor(private crawlerQueueManager: CrawlerQueueManager) {}

  @Cron(CronExpression.EVERY_10_MINUTES)
  async checkTimeOfTheLastRequest() {
    try {
      if (process.env.ENV !== "prod") {
        return;
      }
      const currentTime = new Date();
      const lastRequestAt = new Date(QueueMetadata.parserLastRequest);
      const differenceTime = currentTime.getTime() - lastRequestAt.getTime();
      if (differenceTime >= this.timeout) {
        this.crawlerQueueManager.restart(
          RabbitMQConfig.PREPARE_DATABASE_UNIT_ROUTE
        );
        this.crawlerQueueManager.restart(
          RabbitMQConfig.PREPARE_SITE_UNIT_ROUTE
        );
        this.crawlerQueueManager.restart(RabbitMQConfig.PROCESS_UNIT_ROUTE);

        // TelegramLogger.sendMessage(
        //   `Last ARP parser request was at ${lastRequestAt.toISOString()}.\nChecked at ${currentTime.toISOString()}`,
        //   'observer'
        // );
        console.log(
          `[${new Date().toJSON()}]`,
          `Last ARP parser request was at ${lastRequestAt.toISOString()}.\nChecked at ${currentTime.toISOString()} observer`
        );
      }
    } catch (e) {
      TelegramLogger.sendMessage(e, "observer");
    }
  }

  // every 2 minutes
  // @Cron('0 */2 * * * *')
  async checkFreezesQueue() {
    try {
      const queueInfo = QueueManager.getQueueInfo();
      const unitQueue = queueInfo.find(
        item => item.name === RabbitMQConfig.PROCESS_UNIT_ROUTE
      );
      if (unitQueue) {
        await TimeService.delay(60 * 1000);
        const queueInfo = QueueManager.getQueueInfo();
        const freshUnitQueue = queueInfo.find(
          item => item.name === RabbitMQConfig.PROCESS_UNIT_ROUTE
        );

        if (
          freshUnitQueue?.length &&
          unitQueue?.length &&
          freshUnitQueue.workList[0].data?.type === "process-one" &&
          freshUnitQueue.workList[0].data?.id === unitQueue.workList[0].data?.id
        ) {
          this.crawlerQueueManager.restart(RabbitMQConfig.PROCESS_UNIT_ROUTE);
          // TelegramLogger.sendMessage('ARP restarted process unit queue');
          console.log(
            `[${new Date().toJSON()}]`,
            "ARP restarted process unit queue"
          );
        }
      }
    } catch (e) {
      e.message = `ARP checkFreezesQueue:\n${e.message}`;
      TelegramLogger.sendMessage(e);
    }
  }
}
