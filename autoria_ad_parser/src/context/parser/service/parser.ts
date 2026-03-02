import { Injectable } from "@nestjs/common";

import { ApiCar } from "../entity/site/ApiCar";
import { ApiSeller } from "../entity/site/ApiSeller";

import { CarDataUpdater } from "./dataUpdater/carDataUpdater";
import { SellerDataUpdater } from "./dataUpdater/sellerDataUpdater";
import { ApiCarFetcher } from "./dataFetcher/apiCarFetcher";
import { ApiSellerFetcher } from "./dataFetcher/apiSellerFetcher";
import { AutoriaVinService } from "./vin-service/autoriaVin.service";
import { TelegramLogger } from "../../../infrastructure/logger/telegramLogger";
import { ResponseToApiSellerTransformer } from "./transformer/response/ResponseToApiSellerTransformer";
import { EmptyRequiredFieldError } from "../error/EmptyRequiredFieldError";

@Injectable()
export class Parser {
  private autoriaApiCar: ApiCar | null = null;
  private autoriaApiSeller: ApiSeller | null = null;
  protected transformer = new ResponseToApiSellerTransformer();

  constructor(
    private readonly carDataUpdater: CarDataUpdater,
    private readonly sellerDataUpdater: SellerDataUpdater,
    private readonly apiCarFetcher: ApiCarFetcher,
    private readonly apiSellerFetcher: ApiSellerFetcher,
    private readonly carVinService: AutoriaVinService
  ) {}

  get car() {
    return this.autoriaApiCar;
  }

  get seller() {
    return this.autoriaApiSeller;
  }

  async parseUnit(identifier: number): Promise<void | never> {
    this.reset();
    await this.prepareData(identifier);

    if (this.autoriaApiSeller?.siteId) {
      this.autoriaApiCar.seller = await this.sellerDataUpdater.update(
        this.autoriaApiSeller
      );

      const car = await this.carDataUpdater.update(this.autoriaApiCar);
      await this.carVinService.checkCarVin(car);
    }
  }

  private async prepareData(identifier: number): Promise<void | never> {
    try {
      this.autoriaApiCar = await this.apiCarFetcher.fetchBySiteIdentifier(
        identifier
      );

      if (this.autoriaApiCar?.siteId) {
        const apiSellerData = await this.apiSellerFetcher.fetchHTMLBySiteIdentifier(
          this.autoriaApiCar.linkToView
        );

        // 429
        // const carData = await this.apiSellerFetcher.fetchCarDataBySiteIdentifier(
        //   String(identifier)
        // );

        let phoneData = "";

        // if (carData?.userSecure?.hash && carData?.userSecure?.expires) {
        //   const phone = await this.apiSellerFetcher.fetchPhone(
        //     String(identifier),
        //     carData.userSecure.hash,
        //     carData.userSecure.expires
        //   );
        //   phoneData = phone?.formattedPhoneNumber;
        // }

        const seller = ({
          ...apiSellerData,
          siteId: Number(this.autoriaApiCar.userSiteId),
          phone: phoneData
        } as unknown) as ApiSeller;

        this.autoriaApiSeller = await this.transformer.transform(seller);
      }
    } catch (e) {
      if (e instanceof EmptyRequiredFieldError) {
        console.log(
          `[${new Date().toJSON()}] ${e?.message} identifier: ${identifier}`
        );
      } else {
        TelegramLogger.sendMessage(e);
      }
    }
  }

  private reset() {
    this.autoriaApiCar = null;
    this.autoriaApiSeller = null;
  }

  createInstance(): Parser {
    return new Parser(
      this.carDataUpdater.createInstance(),
      SellerDataUpdater.createInstance(),
      ApiCarFetcher.createInstance(),
      ApiSellerFetcher.createInstance(),
      AutoriaVinService.createInstance()
    );
  }
}
