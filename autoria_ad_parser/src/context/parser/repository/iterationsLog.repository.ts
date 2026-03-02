import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { getRepository, Repository } from "typeorm";

import { IterationLogEntity } from "../entity/database/iterationLog.entity";

@Injectable()
export class IterationsLogRepository {
  constructor(
    @InjectRepository(IterationLogEntity)
    private readonly repository: Repository<IterationLogEntity>
  ) {}

  async save(entity: IterationLogEntity) {
    return this.repository.save(entity);
  }

  static createInstance(): IterationsLogRepository {
    return new IterationsLogRepository(getRepository(IterationLogEntity));
  }
}
