import { Injectable } from "@nestjs/common";
import axios from "axios";

import { TelegramLogger } from "../../../../infrastructure/logger/telegramLogger";
import { CarRepository } from "../../repository/car.repository";
import {
  VinCheckStatus,
  UpdateCarVinByAutoriaPayload
} from "../../interfaces/checkCarVin";
import { CarEntity } from "../../entity/database/car.entity";
import { CarVinByPlateNumberService } from "./carVinByPlateNumber.service";

@Injectable()
export class AutoriaVinService {
  private autoriaVinServiceUrl =
    "http://136.243.142.25:9094/api/autoria/vin/check";

  constructor(
    private readonly carRepository: CarRepository,
    private readonly carVinByPlateNumberService: CarVinByPlateNumberService
  ) {}

  static createInstance(): AutoriaVinService {
    return new AutoriaVinService(
      CarRepository.createInstance(),
      CarVinByPlateNumberService.createInstance()
    );
  }

  async checkCarVin(car: CarEntity): Promise<any> {
    if (car.isActive && !car.vin) {
      if (
        car.vinCheckStatus !== VinCheckStatus.CHECKED &&
        car.vinCheckStatus !== VinCheckStatus.EXPIRED
      ) {
        await this.sendCarDataToCheckVin(car);
      }
    }
  }

  private async sendCarDataToCheckVin(car: CarEntity): Promise<void> {
    const data = {
      siteId: car.siteId
    };
    try {
      if (car.vinCheckStatus === VinCheckStatus.IN_PROCESS) {
        car.vinCheckStatus = VinCheckStatus.EXPIRED;
        await this.carRepository.save(car);
      }

      car.vinCheckStatus = VinCheckStatus.IN_PROCESS;
      await this.carRepository.save(car);

      await axios.post(this.autoriaVinServiceUrl, data);
    } catch (e) {
      TelegramLogger.sendMessage(
        `Send data to autoria service for check vin failed: siteId=${data.siteId}\n${e.message}`,
        "vinChecker"
      );
      await this.carVinByPlateNumberService.checkCarVin(car);
    }
  }

  async updateCarVin(data: UpdateCarVinByAutoriaPayload): Promise<void> {
    try {
      const car = await this.carRepository.getByApiIdentifier(data.siteId);
      if (car.vinCheckStatus === VinCheckStatus.CHECKED) {
        throw new Error(
          `Trying to rewrite an existing VIN=${car.vin}, status=${car.vinCheckStatus}`
        );
      }

      if (!car.vin) {
        if (typeof data.vin === "string") {
          car.vin = data.vin.replace(/\s/g, "").toUpperCase() || null;
          if (!car.vin) {
            car.vinCheckStatus = null;
            await this.carRepository.save(car);
            await this.carVinByPlateNumberService.checkCarVin(car);
          } else {
            car.vinCheckStatus = VinCheckStatus.CHECKED;
            await this.carRepository.save(car);
            console.log(
              `[${new Date()}] Autoria VIN Update car vin successful: income data: ${JSON.stringify(
                data
              )}`
            );
            // TelegramService.sendMessage(`Update car vin successful: income data: ${JSON.stringify(data)}`, 'vinChecker');
          }
        } else {
          car.vinCheckStatus = null;
          await this.carRepository.save(car);
          await this.carVinByPlateNumberService.checkCarVin(car);
        }
      } else {
        throw new Error(
          `AutoriaVinService trying to rewrite an existing VIN=${car.vin}`
        );
      }
    } catch (e) {
      TelegramLogger.sendMessage(
        `AutoriaVinService update car vin failed: income data: ${JSON.stringify(
          data
        )}\n${e.message}`,
        "vinChecker"
      );
    }
  }
}
