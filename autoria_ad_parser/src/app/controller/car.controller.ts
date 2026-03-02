import { Controller, Res, Body, HttpStatus, Post } from "@nestjs/common";
import { Response } from "express";
import { ApiTags } from "@nestjs/swagger";

import { BaseController } from "../../infrastructure/service/http/base.controller";
import { TelegramLogger } from "../../infrastructure/logger/telegramLogger";
import { CarVinByPlateNumberService } from "../../context/parser/service/vin-service/carVinByPlateNumber.service";
import {
  UpdateCarVinByAutoriaPayload,
  UpdateCarVinPayload
} from "../../context/parser/interfaces/checkCarVin";
import { AutoriaVinService } from "../../context/parser/service/vin-service/autoriaVin.service";

@ApiTags("api")
@Controller("api/car")
export class CarController extends BaseController {
  constructor(
    private readonly carVinService: CarVinByPlateNumberService,
    private readonly autoriaVinService: AutoriaVinService
  ) {
    super();
  }

  @Post("update/vin")
  async updateVin(@Body() data: any, @Res() res: Response) {
    try {
      await this.carVinService.updateCarVin(data);
    } catch (e) {
      TelegramLogger.sendMessage(e, "vinChecker");
    }

    return res.status(HttpStatus.OK).send();
  }

  @Post("update/vin-by-autoria")
  async updateVinByAutoria(
    @Body() data: UpdateCarVinByAutoriaPayload,
    @Res() res: Response
  ) {
    try {
      await this.autoriaVinService.updateCarVin(data);
    } catch (e) {
      TelegramLogger.sendMessage(e, "vinChecker");
    }

    return res.status(HttpStatus.OK).send();
  }
}
