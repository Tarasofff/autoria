import { MessageType, RabbitMQConfig } from "../constants";
import { UnitInProcessEntity } from "../../entity/database/queue/unitInProcess.entity";
import { UnitsRepository } from "../../repository/units.repository";
import { Injectable } from "@nestjs/common";
import { AbstractRecursiveProcessingService } from "./abstractRecursiveProcessingService";
import { UnitsInterface } from "../../interfaces/unitsInterface";
import { QueueManager } from "../../../../infrastructure/queueManager";

@Injectable()
export class ProcessUnitsService extends AbstractRecursiveProcessingService {
  constructor(private readonly unitsRepository: UnitsRepository) {
    super();
    this.routingKey = RabbitMQConfig.PROCESS_UNIT_ROUTE;
  }

  async publishSingle(id: number) {
    const message = {
      id,
      type: MessageType.PROCESS_ONE_TYPE
    };

    QueueManager.push({
      name: this.routingKey,
      data: message
    });
  }

  async getToPublish(step: number): Promise<UnitsInterface> {
    return await this.unitsRepository.getToPublish(step);
  }

  async save(id: number) {
    let unit = await this.unitsRepository.getById(id);
    if (!unit) {
      unit = new UnitInProcessEntity();
      unit.siteId = id;
      return await this.unitsRepository.save(unit);
    }

    return unit;
  }

  async delete(id: number) {
    return await this.unitsRepository.delete(id);
  }
}
