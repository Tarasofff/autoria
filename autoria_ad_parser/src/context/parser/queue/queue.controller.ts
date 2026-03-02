import { Controller, Res, Get, Param } from "@nestjs/common";
import { Response } from "express";

import { BaseController } from "../../../infrastructure/service/http/base.controller";
import { QueueManager } from "../../../infrastructure/queueManager";
import { MessageType, RabbitMQConfig } from "./constants";
import { CrawlerQueueManager } from "./crawlerQueueManager";

export const QueueAction = [
  "clear",
  "publish",
  "kill",
  "setHandler",
  "restart",
  "restartAll"
];

@Controller()
export class QueueController extends BaseController {
  constructor(private crawlerQueueManager: CrawlerQueueManager) {
    super();
  }

  @Get("queue-info")
  async queueInfo(@Res() res: Response) {
    try {
      return res.send(QueueManager.getQueueInfo());
    } catch (e) {
      return res.status(500).send(e.message);
    }
  }

  @Get("/queue/:name/:action")
  async queueAction(@Res() res: Response, @Param() params: any) {
    try {
      const queueName = params.name;
      const action = params.action;

      if (!Object.values(RabbitMQConfig).includes(queueName)) {
        return res.send("Wrong queue name");
      }

      if (!QueueAction.includes(action)) {
        return res.send("Wrong queue action");
      }

      switch (action) {
        case "clear":
          QueueManager.clear(queueName);
          break;

        case "publish":
          QueueManager.getQueueByName(queueName).push({
            type: MessageType.PROCESS_MANY_TYPE,
            step: 1
          });
          break;

        case "kill":
          QueueManager.kill(queueName);
          break;

        case "setHandler":
          this.crawlerQueueManager.setQueueHandler(queueName);
          break;

        case "restart":
          QueueManager.kill(queueName);
          this.crawlerQueueManager.setQueueHandler(queueName);
          break;

        case "restartAll":
          await CrawlerQueueManager.restartAll();
          break;
      }

      return res.send(QueueManager.getQueueInfo());
    } catch (e) {
      return res.status(500).send(e.message);
    }
  }
}
