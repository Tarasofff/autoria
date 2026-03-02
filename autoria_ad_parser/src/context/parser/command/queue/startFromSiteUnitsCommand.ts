import { Command, Positional } from "nestjs-command";
import { Injectable } from "@nestjs/common";

import { PrepareSiteUnitsService } from "../../queue/service/prepareSiteUnitsService";

@Injectable()
export class StartFromSiteUnitsCommand {
  constructor(
    private readonly prepareSiteUnitsService: PrepareSiteUnitsService
  ) {}

  // npx nestjs-command parse:start:site 1
  @Command({
    command: "parse:start:site <step>",
    describe: "publish site units (step 1)",
    autoExit: false
  })
  async parse(
    @Positional({
      name: "step",
      describe: "step",
      type: "string"
    })
    step: string
  ) {
    await this.prepareSiteUnitsService.publish(Number(step));
  }
}
