import { Injectable, OnModuleInit } from '@nestjs/common';
import { QueueObject, queue } from 'async';
import { LoggerService } from 'src/app/common/service/console-logger/logger.service';
import { Task } from 'src/libs/types';
import { VehicleService } from '../vehicle/vehicle.service';

@Injectable()
export class QueueService implements OnModuleInit {
  private queue: QueueObject<Task>;

  constructor(
    private readonly loggerService: LoggerService,
    private readonly vehicleService: VehicleService,
  ) {}

  async onModuleInit() {
    const parallelTaskCount = 5;

    this.queue = queue(async (payload) => {
      await this.vehicleService.checkVehicleByPlateNumber(payload);
    }, parallelTaskCount);

    this.queue.error((error, payload) => {
      this.loggerService.error(
        `Autoria МВД vin checker onModuleInit${error.message}\nPayload: ${JSON.stringify(payload)}`,
      );
    });
  }

  async addTask(body: Task) {
    this.queue.push(body);
  }
}
