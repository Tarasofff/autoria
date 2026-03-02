import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { getRepository, Repository, LessThanOrEqual } from "typeorm";

import { UnitInReprocessEntity } from "../entity/database/queue/unitInReprocess.entity";

@Injectable()
export class ReprocessUnitsRepository {
  constructor(
    @InjectRepository(UnitInReprocessEntity)
    private readonly repository: Repository<UnitInReprocessEntity>
  ) {}

  async getUnitsToProcess(): Promise<UnitInReprocessEntity[]> {
    const minutes = 10;
    const time = new Date(Date.now() - minutes * 60 * 1000);
    return this.repository.find({
      where: {
        createdAt: LessThanOrEqual(time)
      },
      take: 100
    });
  }

  async create(siteId: number): Promise<UnitInReprocessEntity> {
    return this.save(this.repository.create({ siteId: siteId }));
  }

  async save(
    entity: UnitInReprocessEntity
  ): Promise<UnitInReprocessEntity | never> {
    return this.repository.save(entity);
  }

  async delete(siteId: number) {
    await this.repository.delete({ siteId: siteId });
  }

  static createInstance(): ReprocessUnitsRepository {
    return new ReprocessUnitsRepository(getRepository(UnitInReprocessEntity));
  }
}
