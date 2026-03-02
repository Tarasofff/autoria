import { Transformer } from "../Transformer";
import { AutoriaApiCarResponse } from "../../../interfaces/response/autoriaApiCarResponse";
import { ApiCar } from "../../../entity/site/ApiCar";

export class ResponseToApiCarTransformer extends Transformer<
  AutoriaApiCarResponse,
  ApiCar
> {
  mapIncomingDataToTransformData(): ApiCar {
    const apiCar = new ApiCar();
    apiCar.siteId = this.getRequiredValue("autoData.autoId");
    apiCar.userSiteId = this.getRequiredValue("userId").toString();
    apiCar.vin =
      this.getValue("agreeShowVIN") === 1 ? this.getValue("VIN") || null : null;
    apiCar.hiddenVin = this.getValue("checkedVin.vin")?.includes("xxxx")
      ? this.getValue("checkedVin.vin")
      : null;
    apiCar.title = this.getValue("autoData.title");
    apiCar.statusId = this.getValue("statusId", 0);
    apiCar.linkToView = this.getRequiredValue("linkToView");
    apiCar.EUR = this.getRequiredValue("EUR");
    apiCar.UAH = this.getRequiredValue("UAH");
    apiCar.USD = this.getRequiredValue("USD");
    apiCar.plateNumber = this.getValue("plateNumber");
    apiCar.addDate = this.parseDate("addDate", new Date());
    apiCar.updateDate = this.parseDate("updateDate");
    apiCar.expireDate = this.parseDate("expireDate");
    apiCar.soldDate = this.parseDate("soldDate");
    apiCar.description = this.getRequiredValue("autoData.description");
    apiCar.driveName = this.getValue("autoData.driveName");
    apiCar.fuelName = this.getValue("autoData.fuelName");
    apiCar.gearboxName = this.getValue("autoData.gearboxName");
    apiCar.isActive = this.getRequiredValue("autoData.active");
    apiCar.isSold = this.getRequiredValue("autoData.isSold");
    apiCar.markName = this.getRequiredValue("markName");
    apiCar.modelName = this.getRequiredValue("modelName");
    apiCar.race = this.getRequiredValue("autoData.race");
    apiCar.raceInt = this.getRequiredValue("autoData.raceInt");
    apiCar.year = this.getRequiredValue("autoData.year");
    apiCar.categoryId = this.getRequiredValue("autoData.categoryId");
    apiCar.categoryTitleEn = this.getValue("autoData.categoryNameEng", "");

    return apiCar;
  }
}
