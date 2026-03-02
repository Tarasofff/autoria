import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { getRepository, Repository } from "typeorm";

import { UnitInProcessEntity } from "../entity/database/queue/unitInProcess.entity";
import { UnitsInterface } from "../interfaces/unitsInterface";
import { Constants } from "../constants";

@Injectable()
export class UnitsRepository {
  constructor(
    @InjectRepository(UnitInProcessEntity)
    private readonly repository: Repository<UnitInProcessEntity>
  ) {}

  async getById(id: number): Promise<UnitInProcessEntity> {
    return await this.repository.findOne({
      where: {
        siteId: id
      }
    });
  }

  async save(unitInProcessEntity: UnitInProcessEntity): Promise<void | never> {
    await this.repository.save(unitInProcessEntity);
  }

  async delete(id: number) {
    await this.repository.delete(id);
  }

  async getUnprocessedCars(step: number): Promise<UnitsInterface> {
    const paginationStart = (step - 1) * Constants.PAGNATION_LIMIT;
    const paginationFinish = step * Constants.PAGNATION_LIMIT;
    const result = await this.repository.query(
      `SELECT c.siteId FROM car c 
LEFT JOIN unit_in_process uinp ON uinp.siteId = c.siteId 
WHERE c.isActive = 1 
AND uinp.siteId IS NULL
LIMIT ${paginationStart}, ${paginationFinish}`
    );

    let ids = result.map(id => {
      return id["siteId"];
    });

    let count = 0;
    if (ids.length) {
      count = ids.length + Constants.PAGNATION_LIMIT * (step - 1);
    }

    return {
      ids: ids,
      count: count
    };
  }

  async clearAll() {
    await this.repository.query(
      "DELETE FROM unit_in_process WHERE siteId != -1"
    );
  }

  async getToPublish(step: number): Promise<UnitsInterface> {
    const result = await this.repository.query(
      `SELECT siteId FROM unit_in_process LIMIT ${Constants.PAGNATION_LIMIT}`
    );

    let ids = result.map(id => {
      return id["siteId"];
    });

    return {
      ids: ids,
      count: ids.length
    };
  }

  // async getToPublish(step: number): Promise<UnitsInterface> {
  //   const paginationStart = (step - 1) * Constants.PAGNATION_LIMIT;
  //   const paginationFinish = step * Constants.PAGNATION_LIMIT;

  //   const result = await this.repository.query(
  //     `SELECT siteId FROM unit_in_process LIMIT ${paginationFinish} OFFSET ${paginationStart}`
  //   );

  //   let ids = result.map((id) => {
  //     return id['siteId'];
  //   });

  //   return {
  //     ids: ids,
  //     count: ids.length,
  //   };
  // }

  static createInstance(): UnitsRepository {
    return new UnitsRepository(getRepository(UnitInProcessEntity));
  }
}
