import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { getRepository, Repository } from "typeorm";

import { SellerEntity } from "../entity/database/seller.entity";
import { MainEntityRepository } from "../interfaces/repository/mainEntityRepository";

@Injectable()
export class SellerRepository implements MainEntityRepository<SellerEntity> {
  constructor(
    @InjectRepository(SellerEntity)
    private readonly sellerRepository: Repository<SellerEntity>
  ) {}

  async getByApiIdentifier(identifier: number) {
    const result = await this.sellerRepository.findOne({
      where: {
        siteId: identifier
      }
    });
    if (!result) {
      throw new NotFoundException(`Seller with id ${identifier} not found`);
    }

    return result;
  }

  async save(entity: SellerEntity) {
    return this.sellerRepository.save(entity);
  }

  static createInstance(): SellerRepository {
    return new SellerRepository(getRepository(SellerEntity));
  }
}
