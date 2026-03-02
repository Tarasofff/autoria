import { RabbitMQConfig } from "../context/parser/queue/constants";

export class QueueMetadata {
  static parserLastRequest = new Date();
  static reprocessParserLastRequest = new Date();

  private static dataContainer: Record<
    RabbitMQConfig,
    QueueInfo
  > = {} as Record<RabbitMQConfig, QueueInfo>;

  static addData(payload: AddMetadataPayload) {
    if (!this.dataContainer[payload.queueName]) {
      this.dataContainer[payload.queueName] = {
        currentStep: 1,
        maxStep: 1
      };
    }

    this.dataContainer[payload.queueName] = {
      ...this.dataContainer[payload.queueName],
      ...payload.data
    };
    if (
      !this.dataContainer[payload.queueName].maxStep ||
      this.dataContainer[payload.queueName].currentStep >
        this.dataContainer[payload.queueName].maxStep
    ) {
      this.dataContainer[payload.queueName].maxStep = this.dataContainer[
        payload.queueName
      ].currentStep;
    }
  }

  static getInfo(name: string): QueueInfo {
    return this.dataContainer[name];
  }
}

interface QueueInfo {
  currentStep: number;
  maxStep: number;
}

interface AddMetadataPayload {
  queueName: RabbitMQConfig;
  data: Omit<QueueInfo, "maxStep">;
}
