import { Injectable } from "@nestjs/common";

import { FetcherConstructor } from "./fetcherConstructor";
import { HtmlCar } from "../../entity/site/HtmlCar";
import { HtmlResponseToHtmlCarTransformer } from "../transformer/response/HtmlResponseToHtmlCarTransformer";
import { RequestToSiteFailedError } from "../../error/RequestToSiteFailedError";
import { Requester } from "../requester";

@Injectable()
export class HtmlCarFetcher extends FetcherConstructor {
  protected transformer = new HtmlResponseToHtmlCarTransformer();

  private baseUrl = "https://auto.ria.com{siteIdentifier}";

  async fetchBySiteIdentifier(identifier: string): Promise<HtmlCar | never> {
    if (typeof identifier === "string" && !identifier.trim()) {
      throw new RequestToSiteFailedError(
        `Can't fetch html data for car by empty identifier`
      );
    }
    const url = this.baseUrl.replace("{siteIdentifier}", identifier);
    const htmlData = await this.requester.sendGetRequest(url);

    return this.transformer.transform(htmlData);
  }

  static createInstance(): HtmlCarFetcher {
    return new HtmlCarFetcher(Requester.createInstance());
  }
}
