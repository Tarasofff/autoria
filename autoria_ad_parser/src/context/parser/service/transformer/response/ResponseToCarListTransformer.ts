import { Transformer } from "../Transformer";
import { AutoriaApiCarListResponse } from "../../../interfaces/response/autoriaApiCarListResponse";
import { Units } from "../../../entity/site/Units";
import { DataIsNotArrayError } from "../../../error/DataIsNotArrayError";

export class ResponseToCarListTransformer extends Transformer<
  AutoriaApiCarListResponse,
  Units
> {
  mapIncomingDataToTransformData(): Units {
    const ids = this.getRequiredValue("result.search_result.ids");
    const count = this.getRequiredValue("result.search_result.count");
    if (!Array.isArray(ids)) {
      throw new DataIsNotArrayError(
        `Transform units failed: ids must be an array.`
      );
    }
    const carList = new Units();
    carList.ids = ids;
    carList.count = count;

    return carList;
  }
}
