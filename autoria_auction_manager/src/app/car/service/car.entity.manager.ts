import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Injectable } from '@nestjs/common';
import { CarEntity } from '../../../database/entities/car/car.entity';
// import { EXTERNAL_DB_CONNECTION_NAME } from '../constants/constants';
import { TelegramLoggerService } from '../../common/service/telegram/telegram.logger.service';
import { UpdateCarAuctionValidator } from '../validation/update.car.auction.validator';

@Injectable()
export class CarEntityManager {
  constructor(
    @InjectRepository(CarEntity)
    private repository: Repository<CarEntity>,
    // @InjectRepository(CarEntity, EXTERNAL_DB_CONNECTION_NAME)
    // private externalRepository: Repository<CarEntity>,
  ) {}

  async getCarsReadyToProcessingByAuction(): Promise<CarEntity[]> {
    return this.repository
      .createQueryBuilder()
      .select()
      .where('vin IS NOT NULL')
      .andWhere('isCopart IS NULL')
      .andWhere('isIaai IS NULL')
      .take(100)
      .getMany();
  }

  async updateCarAuctionType(cars: CarEntity[], payload: UpdateCarAuctionValidator): Promise<void> {
    cars.forEach((item) => {
      item.isCopart = payload.copart.includes(item.vin?.toUpperCase());
      item.isIaai = payload.iaai.includes(item.vin?.toUpperCase());
    });

    try {
      await this.repository.save(cars);
    } catch (e) {
      e.message = `Default db connection.\n${e.message}`;
      TelegramLoggerService.sendMessage(e, 'auctionManager');
    }

    // try {
    //   await this.externalRepository.save(cars);
    // } catch (e) {
    //   e.message = `${EXTERNAL_DB_CONNECTION_NAME} db connection.\n${e.message}`;
    //   TelegramLogger.sendMessage(e, 'auctionManager')
    // }
  }
}
