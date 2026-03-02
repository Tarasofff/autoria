import { Body, Controller, Post, Res } from '@nestjs/common';
import { Response } from 'express';
import { Task } from 'src/libs/types';
import { QueueService } from '../../service/queue/queue.service';

@Controller('vehicle')
export class VehicleController {
  constructor(private readonly queueService: QueueService) {}

  @Post('plate-number')
  async checkVehicleByPlateNumber(@Body() body: Task, @Res() res: Response) {
    this.queueService.addTask(body);
    return res.status(200).send({ result: 'ok' });
  }
}
