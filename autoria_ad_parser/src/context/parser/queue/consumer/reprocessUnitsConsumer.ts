import { Injectable } from "@nestjs/common";
import { eachOfSeries } from "async";

import { TelegramLogger } from "../../../../infrastructure/logger/telegramLogger";
import { Parser } from "../../service/parser";
import { MessageType, RabbitMQConfig } from "../constants";
import {
  ProcessOneMessageInterface,
  ProcessUnitMessageInterface
} from "../../interfaces/rabbitMQMessageInterface";
import { InactiveRequesterError } from "../../error/InactiveRequesterError";
import { StopRequesterError } from "../../error/StopRequesterError";
import { ReprocessUnitsRepository } from "../../repository/reprocessUnits.repository";
import { ReprocessUnitsService } from "../service/reprocessUnitsService";
import { Requester } from "../../service/requester";
import { QueueManager } from "../../../../infrastructure/queueManager";
import { QueuePrefetchCount } from "../../../../infrastructure/constants";
import { QueueMetadata } from "../../../../infrastructure/QueueMetadata";

const delay = (ms: number) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

@Injectable()
export class ReprocessUnitsConsumer {
  constructor(
    private parser: Parser,
    private reprocessUnitsRepository: ReprocessUnitsRepository,
    private reprocessUnitsService: ReprocessUnitsService,
    private readonly requester: Requester
  ) {}

  onApplicationBootstrap() {
    QueueManager.setHandler({
      callback: this.processMessage.bind(this),
      name: RabbitMQConfig.REPROCESS_UNIT_ROUTE,
      concurrency: QueuePrefetchCount
    });

    this.processMessage({
      type: MessageType.PROCESS_MANY_TYPE,
      step: 1
    });
  }

  async processMessage(message: ProcessUnitMessageInterface) {
    QueueMetadata.reprocessParserLastRequest = new Date();

    if (message.type === MessageType.PROCESS_ONE_TYPE) {
      await this.parseUnit(message);
    } else if (message.type === MessageType.PROCESS_MANY_TYPE) {
      try {
        await this.process();
      } catch (e) {}
    }
  }

  private async parseUnit(message: ProcessOneMessageInterface) {
    try {
      const parser = this.parser.createInstance();
      await parser.parseUnit(message.id);
    } catch (e) {
      if (e instanceof StopRequesterError) {
        // turn on after prod tests
        await this.requester.stop(); //ENABLE 21/03/2024
      } else if (e instanceof InactiveRequesterError) {
        TelegramLogger.sendMessage(e);
        throw e;
      }
      e.message = `Reprocess unit ${e.message}`;
      TelegramLogger.sendMessage(e);
    }
    try {
      await this.reprocessUnitsRepository.delete(message.id);
    } catch (e) {
      TelegramLogger.sendMessage(e);
    }
  }

  private async process(): Promise<void> {
    try {
      const reprocessUnits = await this.reprocessUnitsRepository.getUnitsToProcess();
      if (reprocessUnits.length) {
        await eachOfSeries(reprocessUnits, async unit => {
          try {
            await this.reprocessUnitsService.publishSingle(unit.siteId);
          } catch (e) {}
        });
        await this.reprocessUnitsService.publish();
      } else {
        await delay(5000);
        await this.reprocessUnitsService.publish();
      }
    } catch (e) {
      e.message = `Reprocess unit ${e.message}`;
      TelegramLogger.sendMessage(e);
    }
  }
}
