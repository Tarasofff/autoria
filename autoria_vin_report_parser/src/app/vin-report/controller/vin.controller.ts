import { Body, Controller, Post, Res, UsePipes } from '@nestjs/common';
import { Response } from 'express';
import { ValidationPipe } from '../../common/pipe/validation.pipe';
import { CheckVinValidation } from '../validation/check.vin.validation';
import { VinService } from '../service/vin.service';

@Controller('api/autoria')
export class VinController {
  constructor(private vinService: VinService) {}

  @Post('/vin/check')
  @UsePipes(new ValidationPipe())
  async processRequest(@Body() data: CheckVinValidation, @Res() res: Response) {
    this.vinService.addTask(data);
    return res.status(200).send({ result: 'ok' });
  }
}
