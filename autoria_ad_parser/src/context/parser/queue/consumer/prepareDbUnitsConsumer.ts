import { Injectable } from "@nestjs/common";

import { RabbitMQConfig } from "../constants";
import { ProcessUnitsService } from "../service/processUnitsService";
import { UnitsInterface } from "../../interfaces/unitsInterface";
import { PrepareDbUnitsService } from "../service/prepareDbUnitsService";
import { ProcessManyMessageInterface } from "../../interfaces/rabbitMQMessageInterface";
import { QueueManager } from "../../../../infrastructure/queueManager";
import { QueuePrefetchCount } from "../../../../infrastructure/constants";
import { AbstractRecursiveProcessingConsumer } from "./abstractRecursiveProcessingConsumer";

@Injectable()
export class PrepareDbUnitsConsumer extends AbstractRecursiveProcessingConsumer {
  constructor(
    protected readonly prepareDbUnitsService: PrepareDbUnitsService,
    protected readonly processUnitsService: ProcessUnitsService
  ) {
    super(prepareDbUnitsService, "db");
  }

  onApplicationBootstrap() {
    QueueManager.setHandler({
      callback: this.processMessage.bind(this),
      name: RabbitMQConfig.PREPARE_DATABASE_UNIT_ROUTE,
      concurrency: QueuePrefetchCount
    });
  }

  async processMessage(message: ProcessManyMessageInterface) {
    await this.process(message);
  }

  async getUnits(step: number): Promise<UnitsInterface> {
    return await this.prepareDbUnitsService.getUnprocessedCars(step);
  }

  async processUnit(id: number): Promise<any> {
    return this.processUnitsService.save(id);
  }

  async finishProcess(): Promise<any> {
    return this.processUnitsService.publish(1);
  }

  async getNextStep(currentStep: number): Promise<number> {
    return ++currentStep;
  }
}
