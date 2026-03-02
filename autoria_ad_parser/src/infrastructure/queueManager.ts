import { queue, QueueObject } from "async";
import { TelegramLogger } from "./logger/telegramLogger";
import { QueueMetadata } from "./QueueMetadata";
import dotenv from "dotenv";
import path from "path";
dotenv.config({
  path: path.resolve("../environments/.env")
});

export class QueueManager {
  private static queueContainer: Record<string, QueueObject<any>> = {};

  static getQueueByName(name: string): QueueObject<any> {
    if (!this.queueContainer[name]) {
      throw new Error(`ARP: "${name}" queue does not exist.`);
    }

    return this.queueContainer[name];
  }

  static setHandler(payload: HandlerPayload): void {
    if (this.queueContainer[payload.name]) {
      throw new Error(`ARP: "${payload.name}" queue handler already set.`);
    }
    console.log(`[${new Date().toJSON()}]`, payload.name);

    this.queueContainer[payload.name] = queue(async (data: any, callback) => {
      try {
        await payload.callback(data);
      } catch (e) {
        e.message = `ARP "${payload.name}".\n${e.message}`;
        TelegramLogger.sendMessage(e);
      }
      callback();
    }, payload.concurrency || 1);
  }

  static push(payload: PushPayload): void {
    if (process.env.ENV !== "prod") {
      console.log(
        `[${new Date().toJSON()}]`,
        `Push queue data "${payload.name}". ENV is not prod.`
      );
      console.log(`[${new Date().toJSON()}]`, payload.data);
      return;
    }

    this.getQueueByName(payload.name).push(payload.data);
  }

  static clear(name: string): void | never {
    this.getQueueByName(name).remove(payload => true);
  }

  static getQueueInfo(): QueueInfo[] {
    const data = [];

    for (const queueName in this.queueContainer) {
      const queueData: any = {};

      queueData.name = queueName;
      queueData.idle = this.queueContainer[queueName].idle();
      queueData.length = this.queueContainer[queueName].length();
      queueData.inprocess = this.queueContainer[queueName].running();
      queueData.workList = this.queueContainer[queueName].workersList();
      queueData.metaData = QueueMetadata.getInfo(queueName);

      data.push(queueData);
    }

    return data;
  }

  static kill(name: string): void {
    this.getQueueByName(name)?.kill();
    this.queueContainer[name] = undefined;
  }

  static isProcessed(name: string): boolean {
    const queue = this.getQueueByName(name);

    if (queue.idle() && !queue.length()) {
      return false;
    }

    return true;
  }
}

interface HandlerPayload {
  name: string;
  concurrency?: number;
  callback: (payload: any) => any | Promise<any>;
}

interface PushPayload {
  name: string;
  data: any;
}

interface QueueInfo {
  name: string;
  ilde: boolean;
  length: number;
  inprocess: number;
  workList: { data: any }[];
  metaData: any;
}
