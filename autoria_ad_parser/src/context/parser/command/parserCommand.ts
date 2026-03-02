import { Command, Positional } from "nestjs-command";
import { Injectable } from "@nestjs/common";
import { eachSeries, eachOfLimit } from "async";

import { Parser } from "../service/parser";
import { UnitsIdsFetcher } from "../service/dataFetcher/unitsIdsFetcher";

@Injectable()
export class ParserCommand {
  countIterator: number = 0;
  startTime: Date;

  constructor(
    private readonly parser: Parser,
    private readonly unitsIdsFetcher: UnitsIdsFetcher
  ) {}

  //npx nestjs-command parse
  @Command({
    command: "parse <numberOfPages>",
    describe: "parse autoria cars",
    autoExit: false
  })
  async parse(
    @Positional({
      name: "numberOfPages",
      describe: "number of iterated pages for car",
      type: "string"
    })
    numberOfPages: string
  ) {
    console.log("start command");
    const result = [];
    const errors = [];
    this.startTime = new Date();
    const pages = this.getArrayPages(numberOfPages);

    await eachSeries(pages, async (page, callback) => {
      const { ids, count } = await this.unitsIdsFetcher.fetchList({
        page: Number(page)
      });
      const maxPage = Math.floor(count / 100);
      if (page > maxPage) {
        callback(new Error(`Max page = ${maxPage}`));
      }

      await eachOfLimit(ids, 6, async id => {
        try {
          console.log(this.countIterator);
          this.countIterator++;
          await this.parser.parseUnit(Number(id));
          result.push({
            car: this.parser.car,
            seller: this.parser.seller
          });
        } catch (e) {
          errors.push({
            message: e.message,
            code: e.code || e.statusCode,
            id
          });
        }
      });
    });
    console.log({ errors: errors });
    console.log({
      successCount: result.length,
      errorCount: errors.length,
      startTime: this.formatTime(this.startTime),
      endTime: this.formatTime(new Date())
    });
  }

  getArrayPages(numberOfPages: string): number[] {
    const pages: number[] = [];
    let pagesLength = Number(numberOfPages);
    if (!Number.isNaN(pagesLength)) {
      if (pagesLength > 0) {
        pagesLength -= 1;
      }
      for (let i = 0; i <= pagesLength; i++) {
        pages.push(i);
      }
    }

    return pages;
  }

  formatTime(date: Date) {
    return `${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`;
  }
}
