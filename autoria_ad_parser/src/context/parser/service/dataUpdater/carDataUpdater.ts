import { Injectable } from "@nestjs/common";

import { DataUpdaterTemplate } from "./dataUpdaterTemplate";
import { CarEntity } from "../../entity/database/car.entity";
import { CarHistoryEntity } from "../../entity/database/history/carHistory.entity";
import { ApiCarPhotos } from "../../entity/site/ApiCarPhotos";
import { HtmlCar } from "../../entity/site/HtmlCar";

import { ApiCarPhotoFetcher } from "../dataFetcher/apiCarPhotoFetcher";
import { HtmlCarFetcher } from "../dataFetcher/htmlCarFetcher";
import { CarRepository } from "../../repository/car.repository";
import { CarHistoryRepository } from "../../repository/history/carHistory.repository";
import { ApiCar } from "../../entity/site/ApiCar";
import { ApiCarToCarHistoryTransformer } from "../transformer/history/apiCarToCarHistoryTransformer";
import { TelegramLogger } from "../../../../infrastructure/logger/telegramLogger";
import { CategoryEntityManager } from "../category/categoryEntityManager";

@Injectable()
export class CarDataUpdater extends DataUpdaterTemplate<
  CarEntity,
  CarHistoryEntity,
  ApiCar
> {
  private autoriaApiCarPhotos: ApiCarPhotos | null = null;
  private autoriaHtmlCar: HtmlCar | null = null;

  constructor(
    private readonly apiCarPhotoFetcher: ApiCarPhotoFetcher,
    private readonly htmlCarFetcher: HtmlCarFetcher,
    protected readonly mainEntityRepository: CarRepository,
    protected readonly mainEntityHistoryRepository: CarHistoryRepository,
    protected readonly historyTransformer: ApiCarToCarHistoryTransformer,
    private categoryEntityManager: CategoryEntityManager
  ) {
    super();
  }

  protected getApiDataIdentifier(): number {
    return this.autoriaApiData.siteId;
  }

  protected async getSiteEntityFullData() {
    await this.setHtmlData();
    await this.setApiCarPhotoData();
  }

  protected mapSiteDataToDbEntity(existingEntity?: CarEntity) {
    if (!existingEntity) {
      existingEntity = new CarEntity();
    }

    if (this.autoriaApiData) {
      const vinBeforeAccept = existingEntity.vin;
      existingEntity.accept(this.autoriaApiData);
      this.setVin(existingEntity, vinBeforeAccept);
      this.setCategory(existingEntity);
    }

    if (this.autoriaApiCarPhotos) {
      existingEntity.accept(this.autoriaApiCarPhotos);
    }

    if (this.autoriaHtmlCar) {
      existingEntity.accept(this.autoriaHtmlCar);
    }

    return existingEntity;
  }

  private setVin(carEntity: CarEntity, vinBeforeAccept: string | null): void {
    try {
      if (
        typeof carEntity.vin === "string" &&
        (carEntity.vin.indexOf("хххх") !== -1 ||
          carEntity.vin.indexOf("xxxx") !== -1)
      ) {
        carEntity.hiddenVin = carEntity.vin;
        if (vinBeforeAccept) {
          carEntity.vin = vinBeforeAccept;
        } else {
          if (this.autoriaHtmlCar && this.autoriaHtmlCar.vin) {
            carEntity.vin = this.autoriaHtmlCar.vin;
          } else {
            carEntity.vin = null;
          }
        }
      }
    } catch (e) {
      TelegramLogger.sendMessage(
        `Setting car vin failed.\nVIN before accept = ${vinBeforeAccept}\nVIN after accept API = ${this?.autoriaApiData?.vin}, bidfax = ${this?.autoriaHtmlCar?.vin}\n${e.message}`
      );
    }
  }

  private setCategory(car: CarEntity): void {
    try {
      let category;
      if (
        this.autoriaApiData.categoryId === 0 &&
        this.autoriaApiData.categoryTitleEn === "legkovie"
      ) {
        category = this.categoryEntityManager.getByApiId(1);
      } else {
        category = this.categoryEntityManager.getByApiId(
          this.autoriaApiData.categoryId
        );
      }

      if (category) {
        car.carCategory = category;
      }
    } catch (e) {
      e.message = `Set category failed.\n${e.message}`;
      TelegramLogger.sendMessage(e);
    }
  }

  protected reset() {
    this.autoriaHtmlCar = null;
    this.autoriaApiCarPhotos = null;
  }

  protected async setRequiredSiteData() {
    if (!this.mainEntity.additionalDescription || !this.mainEntity.vin) {
      await this.setHtmlData();
      if (this.autoriaHtmlCar) {
        this.mainEntity.accept(this.autoriaHtmlCar);
      }
    }

    if (!this.mainEntity.photos?.length) {
      await this.setApiCarPhotoData();
      if (this.autoriaApiCarPhotos) {
        this.mainEntity.accept(this.autoriaApiCarPhotos);
      }
    }
  }

  private async setHtmlData() {
    try {
      if (this.autoriaApiData.linkToView) {
        this.autoriaHtmlCar = await this.htmlCarFetcher.fetchBySiteIdentifier(
          this.autoriaApiData.linkToView
        );
      }
    } catch (e) {
      TelegramLogger.sendMessage(
        `Failed to fetch html data\ncarSiteId: ${this.autoriaApiData.siteId}\nErrorMessage: ${e.message}`
      );
    }
  }

  private async setApiCarPhotoData() {
    try {
      this.autoriaApiCarPhotos = await this.apiCarPhotoFetcher.fetchBySiteIdentifier(
        this.autoriaApiData.siteId
      );
    } catch (e) {
      TelegramLogger.sendMessage(
        `Failed to fetch photos data\ncarSiteId: ${this.autoriaApiData.siteId}\nErrorMessage: ${e.message}`
      );
    }
  }

  createInstance(): CarDataUpdater {
    return new CarDataUpdater(
      ApiCarPhotoFetcher.createInstance(),
      HtmlCarFetcher.createInstance(),
      CarRepository.createInstance(),
      CarHistoryRepository.createInstance(),
      new ApiCarToCarHistoryTransformer(),
      this.categoryEntityManager
    );
  }
}
