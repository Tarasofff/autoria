import { FetcherConstructor } from "./fetcherConstructor";
import { ApiCarPhotos } from "../../entity/site/ApiCarPhotos";
import { ResponseToApiCarPhotosTransformer } from "../transformer/response/ResponseToApiCarPhotosTransformer";
import { Requester } from "../requester";
import { RequesterRepository } from "../../repository/requester.repository";
import { RequestRepository } from "../../repository/request.repository";

export class ApiCarPhotoFetcher extends FetcherConstructor {
  private baseUrl =
    "https://auto.ria.com/demo/bu/finalPage/photos/{siteIdentifier}?langId=2";
  protected apiCarPhotosTransformer = new ResponseToApiCarPhotosTransformer();

  async fetchBySiteIdentifier(
    identifier: number
  ): Promise<ApiCarPhotos | never> {
    const url = this.baseUrl.replace("{siteIdentifier}", String(identifier));
    const siteData = await this.requester.sendGetRequest(url);

    return this.apiCarPhotosTransformer.transform(siteData);
  }

  static createInstance(): ApiCarPhotoFetcher {
    return new ApiCarPhotoFetcher(
      new Requester(
        RequesterRepository.createInstance(),
        RequestRepository.createInstance()
      )
    );
  }
}
