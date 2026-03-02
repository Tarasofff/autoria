import axios from "axios";

import { CategoryApi, CategoryTransformer } from "./categoryTransformer";

export class CategoryFetcher {
  static async fetch(): Promise<CategoryApi[]> {
    try {
      const { data } = await axios.get("https://auto.ria.com", {
        headers: {
          cookie: "lang_id=2"
        }
      });

      return CategoryTransformer.transform(data);
    } catch (e) {}

    return [];
  }
}
