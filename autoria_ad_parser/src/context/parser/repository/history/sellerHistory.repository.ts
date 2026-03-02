import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { getRepository, Repository } from "typeorm";

import { SellerHistoryEntity } from "../../entity/database/history/sellerHistory.entity";
import { MainHistoryEntityRepository } from "../../interfaces/repository/mainHistoryEntityRepository";

@Injectable()
export class SellerHistoryRepository
  implements MainHistoryEntityRepository<SellerHistoryEntity> {
  constructor(
    @InjectRepository(SellerHistoryEntity)
    private readonly sellerHistoryRepository: Repository<SellerHistoryEntity>
  ) {}

  async save(
    sellerHistoryEntity: SellerHistoryEntity
  ): Promise<SellerHistoryEntity | never> {
    return this.sellerHistoryRepository.save(sellerHistoryEntity);
  }

  static createInstance(): SellerHistoryRepository {
    return new SellerHistoryRepository(getRepository(SellerHistoryEntity));
  }
}
