import { Injectable, OnModuleInit } from "@nestjs/common";

import { CategoryEntityManager } from "./categoryEntityManager";
import { CategoryFetcher } from "./categoryFetcher";

@Injectable()
export class CategoryService implements OnModuleInit {
  constructor(private categoryEntityManager: CategoryEntityManager) {}

  onModuleInit() {
    this.updateCategories();
  }

  async updateCategories(): Promise<void> {
    try {
      const categories = await CategoryFetcher.fetch();

      for (const category of categories) {
        await this.categoryEntityManager.save(category);
      }
    } catch (e) {}
  }
}
