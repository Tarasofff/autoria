import { Transformer } from "../Transformer";
import { ApiCar } from "../../../entity/site/ApiCar";
import { CarHistoryEntity } from "../../../entity/database/history/carHistory.entity";
import { Injectable } from "@nestjs/common";

@Injectable()
export class ApiCarToCarHistoryTransformer extends Transformer<
  ApiCar,
  CarHistoryEntity
> {
  mapIncomingDataToTransformData(): CarHistoryEntity {
    const carHistoryEntity = new CarHistoryEntity();
    carHistoryEntity.isActive = this.getRequiredValue("isActive");
    carHistoryEntity.USD = this.getRequiredValue("USD");
    carHistoryEntity.car = this.getRequiredValue("mainEntity");

    return carHistoryEntity;
  }
}
