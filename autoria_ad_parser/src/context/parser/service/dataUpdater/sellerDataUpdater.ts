import { Injectable, NotFoundException } from "@nestjs/common";

import { DataUpdaterTemplate } from "./dataUpdaterTemplate";
import { SellerEntity } from "../../entity/database/seller.entity";
import { ApiSeller } from "../../entity/site/ApiSeller";
import { SellerHistoryEntity } from "../../entity/database/history/sellerHistory.entity";
import { SellerRepository } from "../../repository/seller.repository";
import { SellerHistoryRepository } from "../../repository/history/sellerHistory.repository";
import { ApiSellerToSellerHistoryTransformer } from "../transformer/history/apiSellerToSellerHistoryTransformer";

@Injectable()
export class SellerDataUpdater extends DataUpdaterTemplate<
  SellerEntity,
  SellerHistoryEntity,
  ApiSeller
> {
  constructor(
    protected readonly mainEntityRepository: SellerRepository,
    protected readonly mainEntityHistoryRepository: SellerHistoryRepository,
    protected readonly historyTransformer: ApiSellerToSellerHistoryTransformer
  ) {
    super();
  }

  protected getApiDataIdentifier(): number {
    return this.autoriaApiData.siteId;
  }

  protected async getSiteEntityFullData() {
    // empty
  }

  protected async setMainEntities(): Promise<void> {
    try {
      this.mainEntity = await this.mainEntityRepository.getByApiIdentifier(
        this.getApiDataIdentifier()
      );
      this.autoriaApiData["mainEntity"] = this.mainEntity;
      this.mainHistoryEntity = this.historyTransformer.transform(
        this.autoriaApiData
      );
    } catch (e) {
      if (e instanceof NotFoundException) {
        this.mainEntity = await this.createMainEntity();
      }
      if (!this.mainEntity) {
        throw new Error("Failed to process seller data");
      }
      this.autoriaApiData["mainEntity"] = this.mainEntity;
      this.mainHistoryEntity = null;
    }
  }

  protected mapSiteDataToDbEntity(existingEntity?: SellerEntity): SellerEntity {
    if (!existingEntity) {
      existingEntity = new SellerEntity();
    }

    if (this.autoriaApiData) {
      existingEntity.accept(this.autoriaApiData);
    }

    return existingEntity;
  }

  protected reset() {}

  protected async setRequiredSiteData() {}

  static createInstance(): SellerDataUpdater {
    return new SellerDataUpdater(
      SellerRepository.createInstance(),
      SellerHistoryRepository.createInstance(),
      new ApiSellerToSellerHistoryTransformer()
    );
  }
}
