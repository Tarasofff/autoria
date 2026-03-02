import { Injectable } from "@nestjs/common";
import axios from "axios";
import { TelegramLogger } from "../../../../infrastructure/logger/telegramLogger";
import { CarRepository } from "../../repository/car.repository";
import {
  MvdVehicleInfo,
  MvdVehicleRecord,
  VinCheckStatus
} from "../../interfaces/checkCarVin";
import { CarEntity } from "../../entity/database/car.entity";

@Injectable()
export class CarVinByPlateNumberService {
  private carVinServiceUrl =
    "http://136.243.142.25:9093/mvd/vehicle/plate-number";

  constructor(private readonly carRepository: CarRepository) {}

  static createInstance(): CarVinByPlateNumberService {
    return new CarVinByPlateNumberService(CarRepository.createInstance());
  }

  async checkCarVin(car: CarEntity): Promise<any> {
    if (car.isActive && !car.vin && car.plateNumber) {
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
      carId: car.id,
      plateNumber: car.plateNumber.replace(/\s/g, "")
    };

    try {
      car.vinCheckStatus = VinCheckStatus.IN_PROCESS;
      await this.carRepository.save(car);
      await axios.post(this.carVinServiceUrl, data);
    } catch (e) {
      car.vinCheckStatus = VinCheckStatus.SEND_REQUEST_FAILED;
      await this.carRepository.save(car);
      TelegramLogger.sendMessage(
        `Send data for check vin failed: carId=${data.carId}, plateNumber=${data.plateNumber}\n${e.message}`,
        "vinChecker"
      );
    }
  }

  private prepareForPartialCompare(str: string) {
    const regexForSpecialCharacters = /[`/\s/g~!@#$%^&*()_|+\-=?;:'",.<>\{\}\[\]\\\/]/gi;

    return str
      .toLowerCase()
      .split(regexForSpecialCharacters)
      .filter(value => value.trim());
  }

  private prepareForFullTrimCompare(str: string) {
    return str.replace(/\s/g, "").toLowerCase();
  }

  private compareVehicles(
    existVehicle: CarEntity,
    incomingVehicleArray: MvdVehicleRecord[]
  ) {
    if (
      incomingVehicleArray.length &&
      existVehicle.markName &&
      existVehicle.modelName &&
      existVehicle.year
    ) {
      return incomingVehicleArray.find(incomingVehicle => {
        if (
          incomingVehicle?.brand &&
          incomingVehicle?.model &&
          incomingVehicle?.makeYear &&
          incomingVehicle?.vin
        ) {
          const isMatchingYear =
            Number(incomingVehicle.makeYear) === Number(existVehicle.year);

          if (
            incomingVehicle.brand.toLowerCase() ===
              existVehicle.markName.toLowerCase() &&
            incomingVehicle.model.toLowerCase() ===
              existVehicle.modelName.toLowerCase() &&
            isMatchingYear
          ) {
            return incomingVehicle;
          }

          const existVehicleMark = this.prepareForFullTrimCompare(
            existVehicle.markName
          );
          const existVehicleModel = this.prepareForFullTrimCompare(
            existVehicle.modelName
          );
          const incomingVehicleMark = this.prepareForFullTrimCompare(
            incomingVehicle.brand
          );
          const incomingVehicleModel = this.prepareForFullTrimCompare(
            incomingVehicle.model
          );

          if (
            existVehicleMark === incomingVehicleMark &&
            existVehicleModel === incomingVehicleModel &&
            isMatchingYear
          ) {
            return incomingVehicle;
          }

          const existVehicleMarkPartial = this.prepareForPartialCompare(
            existVehicle.markName
          );
          const existVehicleModelPartial = this.prepareForPartialCompare(
            existVehicle.modelName
          );
          const incomingVehicleMarkPartial = this.prepareForPartialCompare(
            incomingVehicle.brand
          );
          const incomingVehicleModelPartial = this.prepareForPartialCompare(
            incomingVehicle.model
          );

          const isMatchingMarkPartial = existVehicleMarkPartial.some(value =>
            incomingVehicleMarkPartial.includes(value)
          );
          const isMatchingModelPartial = existVehicleModelPartial.some(value =>
            incomingVehicleModelPartial.includes(value)
          );

          if (
            isMatchingMarkPartial &&
            isMatchingModelPartial &&
            isMatchingYear
          ) {
            return incomingVehicle;
          }

          if (isMatchingMarkPartial && isMatchingYear) {
            return incomingVehicle;
          }
        }
      });
    }
  }

  async updateCarVin(data: MvdVehicleInfo): Promise<void> {
    try {
      if (!data.carId) {
        throw new Error("Invalid payload");
      }
      const car = await this.carRepository.getById(data.carId);
      if (!car) {
        throw new Error("Car entity not found");
      }
      if (car.vinCheckStatus === VinCheckStatus.CHECKED) {
        throw new Error(
          `Trying to rewrite an existing VIN=${car.vin}, status=${car.vinCheckStatus}`
        );
      }

      if (!car.vin) {
        if (data?.records.length) {
          const compareVehicle = this.compareVehicles(car, data.records);
          if (compareVehicle && !!compareVehicle?.vin?.trim()) {
            car.vin =
              compareVehicle.vin.replace(/\s/g, "").toUpperCase() || null;
          }
        }
        car.vinCheckStatus = VinCheckStatus.CHECKED;
        await this.carRepository.save(car);
        console.log(
          `[${new Date()}] MVD VIN Update car vin successful: income data: ${JSON.stringify(
            data
          )}`
        );
        // TelegramService.sendMessage(`Update car vin successful: income data: ${JSON.stringify(data)}`, 'vinChecker');
      } else {
        throw new Error(`Trying to rewrite an existing VIN=${car.vin}`);
      }
    } catch (e) {
      TelegramLogger.sendMessage(
        `Update car vin failed: income data: ${JSON.stringify(data)}\n${
          e.message
        }`,
        "vinChecker"
      );
    }
  }
}
