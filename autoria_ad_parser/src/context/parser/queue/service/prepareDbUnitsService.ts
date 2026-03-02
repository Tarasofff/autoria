import { RabbitMQConfig } from "../constants";
import { AbstractRecursiveProcessingService } from "./abstractRecursiveProcessingService";
import { UnitsInterface } from "../../interfaces/unitsInterface";
import { UnitsRepository } from "../../repository/units.repository";
import { Injectable } from "@nestjs/common";

@Injectable()
export class PrepareDbUnitsService extends AbstractRecursiveProcessingService {
  constructor(private readonly unitsRepository: UnitsRepository) {
    super();
    this.routingKey = RabbitMQConfig.PREPARE_DATABASE_UNIT_ROUTE;
  }

  async getUnprocessedCars(step: number): Promise<UnitsInterface> {
    return this.unitsRepository.getUnprocessedCars(step);
  }

  async clearData() {
    return this.unitsRepository.clearAll();
  }
}
