import { Command, Positional } from "nestjs-command";
import { Injectable } from "@nestjs/common";

import { HtmlCarFetcher } from "../service/dataFetcher/htmlCarFetcher";

@Injectable()
export class CarHtmlParserCommand {
  constructor(private readonly htmlCarFetcher: HtmlCarFetcher) {}

  // npx nestjs-command parse:html-car auto_bmw_x5_m_27534438.html
  @Command({
    command: "parse:html-car <link>",
    describe: "parse autoria html car",
    autoExit: false
  })
  async parse(
    @Positional({
      name: "link",
      describe: "car link",
      type: "string"
    })
    link: string
  ) {
    const htmlCar = await this.htmlCarFetcher.fetchBySiteIdentifier(`/${link}`);

    console.log(htmlCar);
  }
}
