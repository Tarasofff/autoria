import { Injectable, OnModuleInit } from "@nestjs/common";
import { Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";

import { CarCategoryEntity } from "../../entity/database/carCategory.entity";
import { CategoryApi } from "./categoryTransformer";

@Injectable()
export class CategoryEntityManager implements OnModuleInit {
  private categories: CarCategoryEntity[] = [];

  constructor(
    @InjectRepository(CarCategoryEntity)
    private repository: Repository<CarCategoryEntity>
  ) {}

  async onModuleInit(): Promise<void> {
    this.categories = await this.repository.find();
  }

  getByApiId(apiId: number): CarCategoryEntity | undefined {
    return this.categories.find(item => item.apiId === apiId);
  }

  async save(categoryApi: CategoryApi): Promise<CarCategoryEntity> {
    let categoryEntity = await this.repository.findOne({
      apiId: categoryApi.apiId
    });

    if (!categoryEntity) {
      categoryEntity = await this.repository.save(
        this.repository.create({
          apiId: categoryApi.apiId,
          title: categoryApi.title
        })
      );

      this.categories.push(categoryEntity);
    }

    return categoryEntity;
  }
}
