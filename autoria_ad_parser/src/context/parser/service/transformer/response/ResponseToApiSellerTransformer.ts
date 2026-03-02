import { Transformer } from "../Transformer";
import { ApiSeller } from "../../../entity/site/ApiSeller";

export class ResponseToApiSellerTransformer extends Transformer<
  ApiSeller,
  ApiSeller
> {
  mapIncomingDataToTransformData(): ApiSeller {
    const apiSeller = new ApiSeller();
    apiSeller.siteId = this.getValue("siteId");
    apiSeller.siteName = this.getValue("siteName");
    apiSeller.email = this.getValue("email");
    apiSeller.registeredDate = this.getValue("registeredDate");
    apiSeller.countOfActiveAuto = this.getRequiredValue("countOfActiveAuto");
    apiSeller.countOfSoldAuto = this.getRequiredValue("countOfSoldAuto");
    apiSeller.city = this.getValue("city");
    apiSeller.phone = this.getValue("phone");
    apiSeller.type = this.getValue("type");
    apiSeller.region = this.getValue("region");

    if (
      (apiSeller.email !== null && typeof apiSeller.email !== "string") ||
      !apiSeller.email
    ) {
      apiSeller.email = null;
    }

    if (!apiSeller.siteId) {
      throw new Error(`Transform Error: field userData.siteId is required`);
    }

    return apiSeller;
  }
}
