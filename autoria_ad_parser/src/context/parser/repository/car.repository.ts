import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, getRepository } from "typeorm";

import { CarEntity } from "../entity/database/car.entity";
import { MainEntityRepository } from "../interfaces/repository/mainEntityRepository";

@Injectable()
export class CarRepository implements MainEntityRepository<CarEntity> {
  constructor(
    @InjectRepository(CarEntity)
    private readonly carRepository: Repository<CarEntity>
  ) {}

  async getByApiIdentifier(identifier: number) {
    const result = await this.carRepository.findOne({
      where: {
        siteId: identifier
      },
      relations: ["photos"]
    });

    if (!result) {
      throw new NotFoundException(`Car with id ${identifier} not found`);
    }

    return result;
  }

  async save(entity: CarEntity) {
    return this.carRepository.save(entity);
  }

  async getById(id: number): Promise<CarEntity> {
    return this.carRepository.findOne(id);
  }

  static createInstance(): CarRepository {
    return new CarRepository(getRepository(CarEntity));
  }
}
