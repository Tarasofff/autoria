import { MessageType } from "../constants";
import { QueueManager } from "../../../../infrastructure/queueManager";
import { QueueMetadata } from "../../../../infrastructure/QueueMetadata";

export abstract class AbstractRecursiveProcessingService {
  protected routingKey: string;

  async publish(step: number) {
    QueueMetadata.addData({
      queueName: this.routingKey as any,
      data: {
        currentStep: step
      }
    });
    const message = {
      step,
      type: MessageType.PROCESS_MANY_TYPE
    };

    QueueManager.push({
      name: this.routingKey,
      data: message
    });
  }
}
