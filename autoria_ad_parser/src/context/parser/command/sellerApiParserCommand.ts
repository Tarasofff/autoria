import { Command, Positional } from "nestjs-command";
import { Injectable } from "@nestjs/common";

import { ApiSellerFetcher } from "../service/dataFetcher/apiSellerFetcher";
import { ApiCarFetcher } from "../service/dataFetcher/apiCarFetcher";

@Injectable()
export class SellerApiParserCommand {
  constructor(
    private readonly apiSellerFetcher: ApiSellerFetcher,
    private readonly apiCarFetcher: ApiCarFetcher
  ) {}

  // npx nestjs-command parse:seller 3776864
  @Command({
    command: "parse:seller <id>",
    describe: "parse autoria seller",
    autoExit: false
  })
  async parse(
    @Positional({
      name: "id",
      describe: "seller id",
      type: "string"
    })
    id: string
  ) {
    const car = await this.apiCarFetcher.fetchBySiteIdentifier(Number(id));

    const apiSellerData = await this.apiSellerFetcher.fetchHTMLBySiteIdentifier(
      car.linkToView
    );

    const carData = await this.apiSellerFetcher.fetchCarDataBySiteIdentifier(
      String(Number(id))
    );

    const phoneData = await this.apiSellerFetcher.fetchPhone(
      String(Number(id)),
      carData.userSecure.hash,
      carData.userSecure.expires
    );

    const seller = {
      ...apiSellerData,
      siteId: Number(car.userSiteId),
      phone: phoneData.formattedPhoneNumber || ""
    };

    console.log(`[seller]`, seller);
  }
}
