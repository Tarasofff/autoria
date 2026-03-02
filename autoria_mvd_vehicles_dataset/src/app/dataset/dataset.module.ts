import { DatasetService } from './service/dataset/dataset.service';
import { DatasetController } from './controller/dataset/dataset.controller';
import { Module } from '@nestjs/common';
import { VehicleService } from './service/vehicle/vehicle.service';
import { MulterModule } from '@nestjs/platform-express';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Dataset, VehicleInfo } from 'src/database/entities';
import { multerOptions } from 'src/config/multer/multer.config';
import { FileService } from './service/file/file.service';
import { VehicleController } from './controller/vehicle/vehicle.controller';
import { HttpModule } from '@nestjs/axios';
import { FetchService } from './service/fetch/fetch.service';
import { CommonModule } from '../common/common.module';
import { QueueService } from './service/queue/queue.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Dataset, VehicleInfo]),
    MulterModule.register(multerOptions),
    HttpModule,
    CommonModule,
  ],
  controllers: [DatasetController, VehicleController],
  providers: [FileService, DatasetService, VehicleService, FetchService, QueueService],
  exports: [FileService, DatasetService, VehicleService, FetchService, QueueService],
})
export class DatasetModule {}
