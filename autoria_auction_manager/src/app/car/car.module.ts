import { Module } from '@nestjs/common';
import { CarAuctionService } from './service/car.auction.service';
import { CarEntityManager } from './service/car.entity.manager';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CarEntity } from 'src/database/entities';
import { CommonModule } from '../common/common.module';
// import { EXTERNAL_DB_CONNECTION_NAME } from './constants/constants';

@Module({
  imports: [
    CommonModule,
    TypeOrmModule.forFeature([CarEntity]),
    // TypeOrmModule.forFeature([CarEntity], EXTERNAL_DB_CONNECTION_NAME)
  ],
  providers: [CarAuctionService, CarEntityManager],
})
export class CarModule {}
