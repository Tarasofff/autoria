import { MainEntityRepository } from "../../interfaces/repository/mainEntityRepository";
import { MainHistoryEntityRepository } from "../../interfaces/repository/mainHistoryEntityRepository";
import { Transformer } from "../transformer/Transformer";

export abstract class DataUpdaterTemplate<
  DatabaseEntity,
  HistoryEntity,
  SiteEntity
> {
  protected autoriaApiData: SiteEntity;
  protected mainEntity: DatabaseEntity;
  protected mainHistoryEntity: HistoryEntity;

  protected mainEntityRepository: MainEntityRepository<DatabaseEntity>;
  protected mainEntityHistoryRepository: MainHistoryEntityRepository<
    HistoryEntity
  >;

  protected historyTransformer: Transformer<SiteEntity, HistoryEntity>;

  async update(autoriaApiData: SiteEntity): Promise<DatabaseEntity> {
    this.reset();
    this.autoriaApiData = autoriaApiData;
    await this.prepareData();
    await this.updateIfNecessary();
    return this.mainEntity;
  }

  protected abstract reset(): void;

  protected async prepareData(): Promise<void> {
    await this.setMainEntities();
    await this.setRequiredSiteData();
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
      this.mainEntity = await this.createMainEntity();
      this.autoriaApiData["mainEntity"] = this.mainEntity;
      this.mainHistoryEntity = null;
    }
  }

  protected abstract getApiDataIdentifier(): number;

  protected async createMainEntity() {
    await this.getSiteEntityFullData();
    const mappedEntity = this.mapSiteDataToDbEntity();

    return await this.mainEntityRepository.save(mappedEntity);
  }

  protected abstract getSiteEntityFullData(): Promise<void>;
  protected abstract mapSiteDataToDbEntity(
    existingEntity?: DatabaseEntity
  ): DatabaseEntity;

  protected abstract setRequiredSiteData();

  protected async updateIfNecessary() {
    const isNecessaryUpdateHistory = await this.isNecessaryUpdateHistory();
    const isNecessaryUpdateMainEntity = await this.isNecessaryUpdateMainEntity();

    if (isNecessaryUpdateHistory || isNecessaryUpdateMainEntity) {
      this.mapSiteDataToDbEntity(this.mainEntity);
      await this.mainEntityRepository.save(this.mainEntity);
    }

    if (isNecessaryUpdateHistory) {
      if (!this.mainHistoryEntity) {
        const autoriaApiData = this.historyTransformer.transform(
          this.autoriaApiData
        );
        this.mainHistoryEntity = autoriaApiData;
      }

      await this.mainEntityHistoryRepository.save(this.mainHistoryEntity);
    }
  }

  private async isNecessaryUpdateHistory(): Promise<boolean> {
    if (!this.mainHistoryEntity) {
      return true;
    }

    const keys = Object.keys(this.mainHistoryEntity);
    for (let i = 0; i < keys.length; i++) {
      if (
        keys[i] !== "createdAt" &&
        keys[i] !== "id" &&
        typeof this.mainHistoryEntity[keys[i]] !== "object" &&
        this.mainEntity[keys[i]] !== this.mainHistoryEntity[keys[i]]
      ) {
        return true;
      }
    }

    return false;
  }

  private async isNecessaryUpdateMainEntity(): Promise<boolean> {
    const keys = Object.keys(this.autoriaApiData);

    for (let i = 0; i < keys.length; i++) {
      if (
        keys[i] !== "createdAt" &&
        keys[i] !== "id" &&
        typeof this.mainEntity[keys[i]] !== "object" &&
        this.autoriaApiData[keys[i]] !== undefined &&
        this.autoriaApiData[keys[i]] !== null &&
        this.mainEntity[keys[i]] !== this.autoriaApiData[keys[i]]
      ) {
        return true;
      }
    }

    return false;
  }
}
