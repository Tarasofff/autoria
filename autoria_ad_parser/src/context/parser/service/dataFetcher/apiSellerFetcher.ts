import { Injectable } from "@nestjs/common";
import { FetcherConstructor } from "./fetcherConstructor";
import { Requester } from "../requester";
import { HtmlResponseToSellerTransformer } from "../transformer/seller/html.response.to.seller.transformer";
import { ApiSeller } from "../../entity/site/ApiSeller";

@Injectable()
export class ApiSellerFetcher extends FetcherConstructor {
  private baseUrl = "https://auto.ria.com{siteIdentifier}";
  private carUrl =
    "https://auto.ria.com/demo/bu/mainPage/rotator/item/{siteIdentifier}?type=bu&langId=4";
  private phoneUrl = "https://auto.ria.com/users/phones/{siteIdentifier}";
  private transformer = new HtmlResponseToSellerTransformer();

  private getDefaultSellerData(): ApiSeller {
    return ({
      siteName: "",
      registeredDate: "",
      countOfActiveAuto: 0,
      countOfSoldAuto: 0,
      region: null,
      city: "",
      type: ""
    } as unknown) as ApiSeller;
  }

  async fetchHTMLBySiteIdentifier(identifier: string): Promise<ApiSeller> {
    if (typeof identifier === "string" && !identifier.trim()) {
      return this.getDefaultSellerData();
    }
    const url = this.baseUrl.replace("{siteIdentifier}", identifier);

    const html = await this.requester.sendGetRequest(url);
    if (!html) {
      return this.getDefaultSellerData();
    }
    return await this.transformer.transform(html);
  }

  async fetchCarDataBySiteIdentifier(identifier: string) {
    const url = this.carUrl.replace("{siteIdentifier}", identifier);

    return await this.requester.sendGetRequest(url);
  }

  async fetchPhone(identifier: string, hash: string, expires: number) {
    const url = this.phoneUrl.replace(
      "{siteIdentifier}",
      `${identifier}?hash=${hash}&expires=${expires}`
    );

    return await this.requester.sendGetRequest(url);
  }

  static createInstance(): ApiSellerFetcher {
    return new ApiSellerFetcher(Requester.createInstance());
  }
}
