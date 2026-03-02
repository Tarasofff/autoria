import { Injectable } from "@nestjs/common";
import axios from "axios";

import { ProcessUnitsConsumer } from "./consumer/processUnitsConsumer";
import { PrepareDbUnitsConsumer } from "./consumer/prepareDbUnitsConsumer";
import { PrepareSiteUnitsConsumer } from "./consumer/prepareSiteUnitsConsumer";
import { ReprocessUnitsConsumer } from "./consumer/reprocessUnitsConsumer";
import { RabbitMQConfig } from "./constants";
import { QueueManager } from "../../../infrastructure/queueManager";
import { TelegramLogger } from "../../../infrastructure/logger/telegramLogger";

@Injectable()
export class CrawlerQueueManager {
  constructor(
    private processUnitsConsumer: ProcessUnitsConsumer,
    private prepareDbUnitsConsumer: PrepareDbUnitsConsumer,
    private prepareSiteUnitsConsumer: PrepareSiteUnitsConsumer,
    private reprocessUnitsConsumer: ReprocessUnitsConsumer
  ) {}

  static async restartAll() {
    const queues = [
      RabbitMQConfig.PROCESS_UNIT_ROUTE,
      RabbitMQConfig.PREPARE_SITE_UNIT_ROUTE,
      RabbitMQConfig.PREPARE_DATABASE_UNIT_ROUTE
    ];

    for (const name in queues) {
      try {
        const url = `http://136.243.142.25:9091/queue/${name}/restart`;
        await axios.get(url);
      } catch (e) {
        TelegramLogger.sendMessage(e);
      }
    }
  }

  setQueueHandler(name: RabbitMQConfig) {
    switch (name) {
      case RabbitMQConfig.PROCESS_UNIT_ROUTE:
        this.processUnitsConsumer.onApplicationBootstrap();
        break;

      case RabbitMQConfig.PREPARE_SITE_UNIT_ROUTE:
        this.prepareSiteUnitsConsumer.onApplicationBootstrap();
        break;

      case RabbitMQConfig.REPROCESS_UNIT_ROUTE:
        this.reprocessUnitsConsumer.onApplicationBootstrap();
        break;

      case RabbitMQConfig.PREPARE_DATABASE_UNIT_ROUTE:
        this.prepareDbUnitsConsumer.onApplicationBootstrap();
        break;
    }
  }

  restart(name: RabbitMQConfig) {
    QueueManager.kill(name);
    this.setQueueHandler(name);
  }
}
