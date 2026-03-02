import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { getRepository, Repository } from "typeorm";

import { CarHistoryEntity } from "../../entity/database/history/carHistory.entity";
import { MainHistoryEntityRepository } from "../../interfaces/repository/mainHistoryEntityRepository";

@Injectable()
export class CarHistoryRepository
  implements MainHistoryEntityRepository<CarHistoryEntity> {
  constructor(
    @InjectRepository(CarHistoryEntity)
    private readonly carHistoryRepository: Repository<CarHistoryEntity>
  ) {}

  async save(
    carHistoryEntity: CarHistoryEntity
  ): Promise<CarHistoryEntity | never> {
    return this.carHistoryRepository.save(carHistoryEntity);
  }

  static createInstance(): CarHistoryRepository {
    return new CarHistoryRepository(getRepository(CarHistoryEntity));
  }
}
