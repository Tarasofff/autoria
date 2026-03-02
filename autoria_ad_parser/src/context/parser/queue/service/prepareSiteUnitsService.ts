import { RabbitMQConfig } from "../constants";
import { AbstractRecursiveProcessingService } from "./abstractRecursiveProcessingService";
import { Injectable } from "@nestjs/common";

@Injectable()
export class PrepareSiteUnitsService extends AbstractRecursiveProcessingService {
  public constructor() {
    super();
    this.routingKey = RabbitMQConfig.PREPARE_SITE_UNIT_ROUTE;
  }
}
