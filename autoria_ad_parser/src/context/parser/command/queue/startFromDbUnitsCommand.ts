import { Command, Positional } from "nestjs-command";
import { Injectable } from "@nestjs/common";

import { PrepareDbUnitsService } from "../../queue/service/prepareDbUnitsService";

@Injectable()
export class StartFromDbUnitsCommand {
  constructor(private readonly prepareDbUnitsService: PrepareDbUnitsService) {}

  // npx nestjs-command parse:start:db 1
  @Command({
    command: "parse:start:db <step>",
    describe: "publish db units (step 2)",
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
    await this.prepareDbUnitsService.publish(Number(step));
  }
}
