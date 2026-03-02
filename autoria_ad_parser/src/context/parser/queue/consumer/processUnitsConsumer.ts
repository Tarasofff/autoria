import { Injectable } from "@nestjs/common";

import { TelegramLogger } from "../../../../infrastructure/logger/telegramLogger";
import { Parser } from "../../service/parser";
import { MessageType, RabbitMQConfig } from "../constants";
import {
  ProcessOneMessageInterface,
  ProcessUnitMessageInterface
} from "../../interfaces/rabbitMQMessageInterface";
import { InactiveRequesterError } from "../../error/InactiveRequesterError";
import { StopRequesterError } from "../../error/StopRequesterError";
import { AbstractRecursiveProcessingConsumer } from "./abstractRecursiveProcessingConsumer";
import { ProcessUnitsService } from "../service/processUnitsService";
import { UnitsInterface } from "../../interfaces/unitsInterface";
import { PrepareSiteUnitsService } from "../service/prepareSiteUnitsService";
import { ReprocessUnitsRepository } from "../../repository/reprocessUnits.repository";
import { Requester } from "../../service/requester";
import { QueueManager } from "../../../../infrastructure/queueManager";
import { QueuePrefetchCount } from "../../../../infrastructure/constants";

@Injectable()
export class ProcessUnitsConsumer extends AbstractRecursiveProcessingConsumer {
  constructor(
    private readonly parser: Parser,
    private readonly requester: Requester,
    protected readonly processUnitsService: ProcessUnitsService,
    private readonly prepareSiteUnitsService: PrepareSiteUnitsService,
    private readonly reprocessUnitsRepository: ReprocessUnitsRepository
  ) {
    super(processUnitsService, "unit");
  }

  onApplicationBootstrap() {
    QueueManager.setHandler({
      callback: this.processMessage.bind(this),
      name: RabbitMQConfig.PROCESS_UNIT_ROUTE,
      concurrency: QueuePrefetchCount
    });

    this.processMessage({
      type: MessageType.PROCESS_MANY_TYPE,
      step: 1
    });
  }

  async processMessage(message: ProcessUnitMessageInterface) {
    if (message.type === MessageType.PROCESS_ONE_TYPE) {
      await this.parseUnit(message);
    } else if (message.type === MessageType.PROCESS_MANY_TYPE) {
      try {
        await this.process(message);
      } catch (e) {}
    }
  }

  private async parseUnit(message: ProcessOneMessageInterface) {
    let parser = undefined;
    try {
      parser = this.parser.createInstance();
      // await this.parser.parseUnit(message.id);
      await parser.parseUnit(message.id);
    } catch (e) {
      if (e instanceof StopRequesterError) {
        // turn on after prod tests
        await this.requester.stop(); //ENABLE 21/03/2024
      } else if (e instanceof InactiveRequesterError) {
        throw e;
      }
      this.addUnitToReprocess(e, message.id);
    }
    parser = undefined;
  }

  async getUnits(step: number): Promise<UnitsInterface> {
    return await this.processUnitsService.getToPublish(step);
  }

  async processUnit(id: number): Promise<any> {
    await this.processUnitsService.delete(id);
    return await this.processUnitsService.publishSingle(id);
  }

  async finishProcess(): Promise<any> {
    // start from page number = 0
    return this.prepareSiteUnitsService.publish(0);
  }

  async getNextStep(currentStep: number): Promise<number> {
    return currentStep; //++currentStep
  }

  private async addUnitToReprocess(
    error: Error | any,
    siteId: number
  ): Promise<void> {
    if (
      typeof error?.message === "string" &&
      (error.message.indexOf("status code 503") > -1 ||
        error.message.indexOf("timeout of") > -1 ||
        error?.response?.status === 503)
    ) {
      try {
        await this.reprocessUnitsRepository.create(siteId);
      } catch (e) {
        TelegramLogger.sendMessage(e);
      }
    }
  }
}
