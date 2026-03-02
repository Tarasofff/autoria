import { Command, Positional } from "nestjs-command";
import { Injectable } from "@nestjs/common";

import { ApiCarFetcher } from "../service/dataFetcher/apiCarFetcher";
import { CarRepository } from "../repository/car.repository";
import { CarEntity } from "../entity/database/car.entity";

@Injectable()
export class CarApiParserCommand {
  constructor(
    private readonly apiCarFetcher: ApiCarFetcher,
    private readonly carRepository: CarRepository
  ) {}

  // npx nestjs-command parse:car 27534438
  @Command({
    command: "parse:car <id>",
    describe: "parse autoria car",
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
    const apiCarResponse = await this.apiCarFetcher.fetchBySiteIdentifier(
      Number(id)
    );
    const carEntity = new CarEntity();
    carEntity.accept(apiCarResponse);

    await this.carRepository.save(carEntity);

    const savedCar = await this.carRepository.getByApiIdentifier(Number(id));

    console.log({
      apiCarResponse,
      carEntity,
      savedCar
    });
  }
}
