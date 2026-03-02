import { Injectable } from "@nestjs/common";

import { MessageType, RabbitMQConfig } from "../constants";
import { QueueManager } from "../../../../infrastructure/queueManager";

@Injectable()
export class ReprocessUnitsService {
  constructor() {}

  async publish() {
    const message = {
      step: 1,
      type: MessageType.PROCESS_MANY_TYPE
    };

    QueueManager.push({
      name: RabbitMQConfig.REPROCESS_UNIT_ROUTE,
      data: message
    });
  }

  async publishSingle(id: number) {
    const message = {
      id: id,
      type: MessageType.PROCESS_ONE_TYPE
    };

    QueueManager.push({
      name: RabbitMQConfig.REPROCESS_UNIT_ROUTE,
      data: message
    });
  }
}
