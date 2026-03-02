import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { getRepository, Repository } from "typeorm";

import { CarPhotoEntity } from "../entity/database/carPhoto.entity";
import { MainEntityRepository } from "../interfaces/repository/mainEntityRepository";

@Injectable()
export class CarPhotoRepository
  implements MainEntityRepository<CarPhotoEntity> {
  constructor(
    @InjectRepository(CarPhotoEntity)
    private readonly carPhotoRepository: Repository<CarPhotoEntity>
  ) {}

  async getByApiIdentifier(identifier: number) {
    const res = await this.carPhotoRepository.findOne({
      where: {
        siteId: identifier
      }
    });
    return res;
  }

  async save(entity: CarPhotoEntity) {
    const res = await this.carPhotoRepository.save(entity);
    return res;
  }

  async saveMany(
    entities: CarPhotoEntity[]
  ): Promise<CarPhotoEntity[] | never> {
    const res = await this.carPhotoRepository.save(entities);
    return res;
  }

  static createInstance(): CarPhotoRepository {
    return new CarPhotoRepository(getRepository(CarPhotoEntity));
  }
}
