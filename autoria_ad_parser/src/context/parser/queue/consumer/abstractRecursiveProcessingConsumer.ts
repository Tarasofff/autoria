import { eachOfSeries } from "async";

import { ProcessManyMessageInterface } from "../../interfaces/rabbitMQMessageInterface";
import { TelegramLogger } from "../../../../infrastructure/logger/telegramLogger";
import { Constants } from "../../constants";
import { AbstractRecursiveProcessingService } from "../service/abstractRecursiveProcessingService";
import { UnitsInterface } from "../../interfaces/unitsInterface";
import { QueueMetadata } from "../../../../infrastructure/QueueMetadata";

export abstract class AbstractRecursiveProcessingConsumer {
  protected publisherService: AbstractRecursiveProcessingService;
  protected publisherName: string;

  protected constructor(
    publisherService: AbstractRecursiveProcessingService,
    publisherName: string
  ) {
    this.publisherService = publisherService;
    this.publisherName = publisherName;
  }

  async process(message: ProcessManyMessageInterface) {
    QueueMetadata.parserLastRequest = new Date();

    const nextStep = await this.getNextStep(message.step);
    try {
      const units = await this.getUnits(message.step);
      if (units.ids.length > 0) {
        await eachOfSeries(units.ids, async id => {
          try {
            QueueMetadata.parserLastRequest = new Date();
            await this.processUnit(id);
          } catch (e) {
            TelegramLogger.sendMessage(e);
          }
        });

        if (Constants.PAGNATION_LIMIT * message.step < units.count + 1) {
          await this.publisherService.publish(nextStep);
        } else {
          await this.finishProcess();
        }
      } else {
        await this.finishProcess();
      }
    } catch (e) {
      TelegramLogger.sendMessage(e);
      TelegramLogger.sendMessage(
        `Failed to process ${this.publisherName} entities on step ${message.step}`
      );
      await this.publisherService.publish(nextStep);
    }
  }

  abstract getNextStep(currentStep: number): Promise<number>;
  abstract getUnits(step: number): Promise<UnitsInterface>;
  abstract processUnit(id: number);
  abstract finishProcess();
}
