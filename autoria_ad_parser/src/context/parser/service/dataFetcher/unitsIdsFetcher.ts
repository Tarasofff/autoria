import { FetcherConstructor } from "./fetcherConstructor";
import { Units } from "../../entity/site/Units";
import { ResponseToCarListTransformer } from "../transformer/response/ResponseToCarListTransformer";
import { Constants } from "../../constants";
import { Requester } from "../requester";

export class UnitsIdsFetcher extends FetcherConstructor {
  protected transformer = new ResponseToCarListTransformer();
  private baseUrl =
    "https://auto.ria.com/api/search/auto?indexName=auto,order_auto,newauto_search&page={page}&with_last_id=2&countpage={countpage}&year[0].gte=2005";

  async fetchList(params: FetchListParams): Promise<Units | never> {
    const url = this.getUrl(params);
    const siteData = await this.requester.sendGetRequest(url);

    return this.transformer.transform(siteData);
  }

  protected getUrl(params: FetchListParams): string {
    const { page, countPage = Constants.PAGNATION_LIMIT } = params;
    console.log(
      `[${new Date()}]`,
      "PAGE NUMBER",
      page,
      "PAGE COUNT",
      countPage
    );
    return this.baseUrl
      .replace("{page}", String(page))
      .replace("{countpage}", String(countPage));
  }

  static createInstance(): UnitsIdsFetcher {
    return new UnitsIdsFetcher(Requester.createInstance());
  }
}

type FetchListParams = {
  page: number;
  countPage?: number;
};
