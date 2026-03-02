import { Transformer } from "../Transformer";
import { ApiSeller } from "../../../entity/site/ApiSeller";
import { SellerHistoryEntity } from "../../../entity/database/history/sellerHistory.entity";
import { Injectable } from "@nestjs/common";

@Injectable()
export class ApiSellerToSellerHistoryTransformer extends Transformer<
  ApiSeller,
  SellerHistoryEntity
> {
  mapIncomingDataToTransformData(): SellerHistoryEntity {
    const sellerHistoryEntity = new SellerHistoryEntity();
    sellerHistoryEntity.countOfActiveAuto = this.getRequiredValue(
      "countOfActiveAuto"
    );
    sellerHistoryEntity.countOfSoldAuto = this.getRequiredValue(
      "countOfSoldAuto"
    );
    sellerHistoryEntity.seller = this.getRequiredValue("mainEntity");

    return sellerHistoryEntity;
  }
}
