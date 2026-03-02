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

@Injectable()
export class ReprocessParserObserverService {
  // 10 min
  private readonly timeout = 10 * 60 * 1000;

  constructor(private crawlerQueueManager: CrawlerQueueManager) {}

  @Cron(CronExpression.EVERY_10_MINUTES)
  async checkTimeOfTheLastRequest() {
    try {
      if (process.env.ENV !== "prod") {
        return;
      }
      const currentTime = new Date();

      const lastRequestAt = new Date(QueueMetadata.reprocessParserLastRequest);
      const differenceTime = currentTime.getTime() - lastRequestAt.getTime();
      if (differenceTime >= this.timeout) {
        this.crawlerQueueManager.restart(RabbitMQConfig.REPROCESS_UNIT_ROUTE);
        // TelegramLogger.sendMessage(
        //   `Last ARP reprocess parser request was at ${lastRequestAt.toISOString()}.\nChecked at ${currentTime.toISOString()}`,
        //   'observer'
        // );
        console.log(
          `[${new Date().toJSON()}]`,
          `Last ARP reprocess parser request was at ${lastRequestAt.toISOString()}.\nChecked at ${currentTime.toISOString()} observer`
        );
      }
    } catch (e) {
      TelegramLogger.sendMessage(e, "observer");
    }
  }
}
