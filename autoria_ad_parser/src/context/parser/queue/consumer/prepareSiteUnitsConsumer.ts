import { Injectable } from "@nestjs/common";

import { RabbitMQConfig } from "../constants";
import { ProcessManyMessageInterface } from "../../interfaces/rabbitMQMessageInterface";
import { ProcessUnitsService } from "../service/processUnitsService";
import { AbstractRecursiveProcessingConsumer } from "./abstractRecursiveProcessingConsumer";
import { UnitsInterface } from "../../interfaces/unitsInterface";
import { UnitsIdsFetcher } from "../../service/dataFetcher/unitsIdsFetcher";
import { PrepareSiteUnitsService } from "../service/prepareSiteUnitsService";
import { PrepareDbUnitsService } from "../service/prepareDbUnitsService";
import { IterationsLogRepository } from "../../repository/iterationsLog.repository";
import { IterationLogEntity } from "../../entity/database/iterationLog.entity";
import { ApiDataValidator } from "../../service/apiValidator/apiDataValidator";
import { CategoryService } from "../../service/category/categoryService";
import { QueueManager } from "../../../../infrastructure/queueManager";
import { QueuePrefetchCount } from "../../../../infrastructure/constants";

@Injectable()
export class PrepareSiteUnitsConsumer extends AbstractRecursiveProcessingConsumer {
  constructor(
    private readonly fetcher: UnitsIdsFetcher,
    protected readonly prepareSiteUnitsService: PrepareSiteUnitsService,
    protected readonly prepareDbUnitsService: PrepareDbUnitsService,
    protected readonly processUnitsService: ProcessUnitsService,
    private readonly iterationsLogRepository: IterationsLogRepository,
    private categoryService: CategoryService
  ) {
    super(prepareSiteUnitsService, "site");
  }

  onApplicationBootstrap() {
    QueueManager.setHandler({
      callback: this.processMessage.bind(this),
      name: RabbitMQConfig.PREPARE_SITE_UNIT_ROUTE,
      concurrency: QueuePrefetchCount
    });
  }

  async processMessage(message: ProcessManyMessageInterface) {
    if (message.step === 0) {
      await ApiDataValidator.validateAllApiData();
      await this.logNewGlobalIteration();
      await this.categoryService.updateCategories();
    }
    await this.process(message);
  }

  private async logNewGlobalIteration() {
    let iterationLog = new IterationLogEntity();
    iterationLog.createdAt = new Date();
    await this.iterationsLogRepository.save(iterationLog);
  }

  async getUnits(step: number): Promise<UnitsInterface> {
    return await this.fetcher.fetchList({ page: step });
  }

  async processUnit(id: number): Promise<any> {
    return this.processUnitsService.save(id);
  }

  async finishProcess(): Promise<any> {
    await this.prepareDbUnitsService.publish(1);
  }

  async getNextStep(currentStep: number): Promise<number> {
    return ++currentStep;
  }
}
