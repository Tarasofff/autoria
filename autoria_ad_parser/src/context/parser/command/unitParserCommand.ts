import { Command, Positional } from "nestjs-command";
import { Injectable } from "@nestjs/common";

import { ApiCarFetcher } from "../service/dataFetcher/apiCarFetcher";
import { CarEntity } from "../entity/database/car.entity";
import { HtmlCarFetcher } from "../service/dataFetcher/htmlCarFetcher";
import { ApiSellerFetcher } from "../service/dataFetcher/apiSellerFetcher";
import { ApiCarPhotoFetcher } from "../service/dataFetcher/apiCarPhotoFetcher";

import { CarRepository } from "../repository/car.repository";
import { SellerRepository } from "../repository/seller.repository";
import { CarPhotoRepository } from "../repository/carPhoto.repository";
import { SellerEntity } from "../entity/database/seller.entity";
import { CarPhotoEntity } from "../entity/database/carPhoto.entity";
import { ApiSeller } from "../entity/site/ApiSeller";

@Injectable()
export class UnitParserCommand {
  constructor(
    private readonly apiCarFetcher: ApiCarFetcher,
    private readonly htmlCarFetcher: HtmlCarFetcher,
    private readonly apiSellerFetcher: ApiSellerFetcher,
    private readonly apiCarPhotoFetcher: ApiCarPhotoFetcher,

    private readonly carRepository: CarRepository,
    private readonly sellerRepository: SellerRepository,
    private readonly carPhotoRepository: CarPhotoRepository
  ) {}

  // npx nestjs-command parse:unit 27208898
  @Command({
    command: "parse:unit <id>",
    describe: "parse unit car",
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
    const apiCar = await this.apiCarFetcher.fetchBySiteIdentifier(Number(id));
    const apiSellerData = await this.apiSellerFetcher.fetchHTMLBySiteIdentifier(
      apiCar.linkToView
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
      siteId: Number(apiCar.userSiteId),
      phone: phoneData.formattedPhoneNumber || ""
    } as ApiSeller;

    const htmlCar = await this.htmlCarFetcher.fetchBySiteIdentifier(
      apiCar.linkToView
    );
    const carPhotos = await this.apiCarPhotoFetcher.fetchBySiteIdentifier(
      apiCar.siteId
    );

    const sellerEntity = new SellerEntity();
    sellerEntity.accept(seller);

    const savedSeller = await this.sellerRepository.save(sellerEntity);

    const carEntity = new CarEntity();
    carEntity.accept(apiCar);
    carEntity.accept(htmlCar);
    carEntity.seller = savedSeller;

    const savedCar = await this.carRepository.save(carEntity);

    const carPhotoEntities: CarPhotoEntity[] = [];
    carPhotos.photos.forEach(photo => {
      const carPhotoEntity = new CarPhotoEntity();
      photo.visitEntity(carPhotoEntity);
      carPhotoEntity.car = savedCar;
      carPhotoEntities.push(carPhotoEntity);
    });

    const savedPhotos = await this.carPhotoRepository.saveMany(
      carPhotoEntities
    );

    console.log({
      apiCar,
      htmlCar,
      seller,
      carEntity,
      carPhotos,
      savedSeller,
      savedCar,
      savedPhotos
    });
  }
}
