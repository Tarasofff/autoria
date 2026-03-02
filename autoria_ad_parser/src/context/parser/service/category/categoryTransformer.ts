import { parse } from "node-html-parser";

export class CategoryTransformer {
  static async transform(data: string): Promise<CategoryApi[]> {
    const categories: CategoryApi[] = [];
    const html = parse(data);
    const elements = html.querySelectorAll("#categories > option");

    elements.forEach(item => {
      const category = {
        title: item.text.trim(),
        apiId: Number.parseInt(item.getAttribute("value"))
      };

      if (!Number.isNaN(category.apiId)) {
        categories.push(category);
      }
    });

    return categories;
  }
}

export interface CategoryApi {
  apiId: number;
  title: string;
}
