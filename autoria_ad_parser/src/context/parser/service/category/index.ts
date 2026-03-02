import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { CategoryService } from "./categoryService";
import { CarCategoryEntity } from "../../entity/database/carCategory.entity";
import { CategoryEntityManager } from "./categoryEntityManager";

@Module({
  imports: [TypeOrmModule.forFeature([CarCategoryEntity])],
  providers: [CategoryEntityManager, CategoryService],
  exports: [CategoryEntityManager, CategoryService]
})
export class CategoryModule {}
