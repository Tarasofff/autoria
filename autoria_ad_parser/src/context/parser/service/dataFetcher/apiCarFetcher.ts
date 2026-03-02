import { Injectable } from "@nestjs/common";

import { FetcherConstructor } from "./fetcherConstructor";
import { ApiCar } from "../../entity/site/ApiCar";
import { ResponseToApiCarTransformer } from "../transformer/response/ResponseToApiCarTransformer";
import { Requester } from "../requester";

@Injectable()
export class ApiCarFetcher extends FetcherConstructor {
  protected transformer = new ResponseToApiCarTransformer();

  private baseUrl =
    "https://auto.ria.com/demo/bu/searchPage/v2/view/auto/{siteIdentifier}?lang_id=2";

  async fetchBySiteIdentifier(identifier: number): Promise<ApiCar | never> {
    const url = this.baseUrl.replace("{siteIdentifier}", String(identifier));
    const siteData = await this.requester.sendGetRequest(url);

    if (!siteData?.autoData?.autoId || !siteData?.userId) {
      return;
    }

    return this.transformer.transform(siteData);
  }

  static createInstance(): ApiCarFetcher {
    return new ApiCarFetcher(Requester.createInstance());
  }
}
