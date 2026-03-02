import { Command, Positional } from "nestjs-command";
import { Injectable } from "@nestjs/common";

import { ApiCarPhotoFetcher } from "../service/dataFetcher/apiCarPhotoFetcher";

@Injectable()
export class CarPhotoParserCommand {
  constructor(private readonly apiCarPhotoFetcher: ApiCarPhotoFetcher) {}

  // npx nestjs-command parse:car-photos 27534438
  @Command({
    command: "parse:car-photos <id>",
    describe: "parse autoria car photos",
    autoExit: false
  })
  async parse(
    @Positional({
      name: "id",
      describe: "car id",
      type: "string"
    })
    id: string
  ) {
    const carPhotos = await this.apiCarPhotoFetcher.fetchBySiteIdentifier(
      Number(id)
    );

    console.log(carPhotos);
  }
}
