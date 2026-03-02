import { Command, Positional } from "nestjs-command";
import { Injectable } from "@nestjs/common";

import { ProcessUnitsService } from "../../queue/service/processUnitsService";

@Injectable()
export class StartFromProcessUnitsCommand {
  constructor(private readonly processUnitsService: ProcessUnitsService) {}

  // npx nestjs-command parse:start:units 1
  @Command({
    command: "parse:start:units <step>",
    describe: "publish db units (step 3)",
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
    await this.processUnitsService.publish(Number(step));
  }
}
