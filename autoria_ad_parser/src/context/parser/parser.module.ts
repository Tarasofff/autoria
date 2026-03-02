import { forwardRef, Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { RequesterEntity } from "./entity/database/requester/requester.entity";
import { CarEntity } from "./entity/database/car.entity";
import { SellerEntity } from "./entity/database/seller.entity";
import { CarPhotoEntity } from "./entity/database/carPhoto.entity";
import { CarHistoryEntity } from "./entity/database/history/carHistory.entity";
import { SellerHistoryEntity } from "./entity/database/history/sellerHistory.entity";

import { UnitsIdsFetcher } from "./service/dataFetcher/unitsIdsFetcher";
import { ApiCarFetcher } from "./service/dataFetcher/apiCarFetcher";
import { HtmlCarFetcher } from "./service/dataFetcher/htmlCarFetcher";
import { ApiSellerFetcher } from "./service/dataFetcher/apiSellerFetcher";
import { ApiCarPhotoFetcher } from "./service/dataFetcher/apiCarPhotoFetcher";

import { Parser } from "./service/parser";

import { RequesterRepository } from "./repository/requester.repository";
import { CarRepository } from "./repository/car.repository";
import { SellerRepository } from "./repository/seller.repository";
import { CarPhotoRepository } from "./repository/carPhoto.repository";

import { CarDataUpdater } from "./service/dataUpdater/carDataUpdater";
import { SellerDataUpdater } from "./service/dataUpdater/sellerDataUpdater";

import { ParserCommand } from "./command/parserCommand";
import { CarApiParserCommand } from "./command/carApiParserCommand";
import { CarHtmlParserCommand } from "./command/carHtmlParserCommand";
import { CarPhotoParserCommand } from "./command/carPhotoParserCommand";
import { SellerApiParserCommand } from "./command/sellerApiParserCommand";
import { UnitParserCommand } from "./command/unitParserCommand";
import { CarHistoryRepository } from "./repository/history/carHistory.repository";
import { SellerHistoryRepository } from "./repository/history/sellerHistory.repository";
import { ApiCarToCarHistoryTransformer } from "./service/transformer/history/apiCarToCarHistoryTransformer";
import { ApiSellerToSellerHistoryTransformer } from "./service/transformer/history/apiSellerToSellerHistoryTransformer";
import { RequestEntity } from "./entity/database/requester/request.entity";
import { RequestRepository } from "./repository/request.repository";
import { CarController } from "../../app/controller/car.controller";
import { CarVinByPlateNumberService } from "./service/vin-service/carVinByPlateNumber.service";
import { AutoriaVinService } from "./service/vin-service/autoriaVin.service";
import { Requester } from "./service/requester";
import { CarCategoryEntity } from "./entity/database/carCategory.entity";
import { CategoryModule } from "./service/category";
import { UnitInProcessEntity } from "./entity/database/queue/unitInProcess.entity";
import { IterationLogEntity } from "./entity/database/iterationLog.entity";
import { UnitInReprocessEntity } from "./entity/database/queue/unitInReprocess.entity";
import { IterationsLogRepository } from "./repository/iterationsLog.repository";
import { ReprocessUnitsRepository } from "./repository/reprocessUnits.repository";
import { ProcessUnitsService } from "./queue/service/processUnitsService";
import { PrepareSiteUnitsService } from "./queue/service/prepareSiteUnitsService";
import { PrepareDbUnitsService } from "./queue/service/prepareDbUnitsService";
import { ReprocessUnitsService } from "./queue/service/reprocessUnitsService";
import { ProcessUnitsConsumer } from "./queue/consumer/processUnitsConsumer";
import { PrepareDbUnitsConsumer } from "./queue/consumer/prepareDbUnitsConsumer";
import { PrepareSiteUnitsConsumer } from "./queue/consumer/prepareSiteUnitsConsumer";
import { ReprocessUnitsConsumer } from "./queue/consumer/reprocessUnitsConsumer";
import { UnitsRepository } from "./repository/units.repository";
import { StartFromSiteUnitsCommand } from "./command/queue/startFromSiteUnitsCommand";
import { StartFromDbUnitsCommand } from "./command/queue/startFromDbUnitsCommand";
import { StartFromProcessUnitsCommand } from "./command/queue/startFromProcessUnitsCommand";
import { ParserObserverService } from "./parserObserver.service";
import { ReprocessParserObserverService } from "./reprocessParserObserver.service";
import { QueueController } from "./queue/queue.controller";
import { CrawlerQueueManager } from "./queue/crawlerQueueManager";
import { HtmlResponseToSellerTransformer } from "./service/transformer/seller/html.response.to.seller.transformer";

@Module({
  imports: [
    TypeOrmModule.forFeature([
      RequesterEntity,
      CarEntity,
      SellerEntity,
      CarPhotoEntity,
      CarHistoryEntity,
      SellerHistoryEntity,
      RequestEntity,
      CarCategoryEntity,

      UnitInProcessEntity,
      IterationLogEntity,
      UnitInReprocessEntity
    ]),
    CategoryModule
  ],
  controllers: [CarController, QueueController],
  providers: [
    Parser,
    Requester,

    RequesterRepository,
    CarRepository,
    SellerRepository,
    CarPhotoRepository,
    CarHistoryRepository,
    SellerHistoryRepository,
    RequestRepository,

    ApiCarToCarHistoryTransformer,
    ApiSellerToSellerHistoryTransformer,
    HtmlResponseToSellerTransformer,

    UnitsIdsFetcher,
    ApiCarFetcher,
    ApiSellerFetcher,
    ApiCarPhotoFetcher,
    HtmlCarFetcher,

    CarDataUpdater,
    SellerDataUpdater,

    ParserCommand,
    CarApiParserCommand,
    CarHtmlParserCommand,
    CarPhotoParserCommand,
    SellerApiParserCommand,
    UnitParserCommand,

    CarVinByPlateNumberService,
    AutoriaVinService,

    IterationsLogRepository,
    ReprocessUnitsRepository,

    ProcessUnitsService,
    PrepareSiteUnitsService,
    PrepareDbUnitsService,
    ReprocessUnitsService,

    ProcessUnitsConsumer,
    PrepareDbUnitsConsumer,
    PrepareSiteUnitsConsumer,
    ReprocessUnitsConsumer,

    UnitsRepository,
    StartFromSiteUnitsCommand,
    StartFromDbUnitsCommand,
    StartFromProcessUnitsCommand,

    ParserObserverService,
    ReprocessParserObserverService,

    CrawlerQueueManager
  ]
})
export class ParserModule {}
