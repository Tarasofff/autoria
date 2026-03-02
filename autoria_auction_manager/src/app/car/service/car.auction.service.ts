import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { CarEntityManager } from './car.entity.manager';
import { AUCTION_API } from '../constants/constants';
import { TelegramLoggerService } from '../../common/service/telegram/telegram.logger.service';
import { UpdateCarAuctionValidator } from '../validation/update.car.auction.validator';
import { CarAuctionData } from 'src/libs/types';
import { HttpService } from '@nestjs/axios';

@Injectable()
export class CarAuctionService {
  constructor(
    private carEntityManager: CarEntityManager,
    private readonly httpService: HttpService,
  ) {}

  @Cron(CronExpression.EVERY_MINUTE)
  async auctionHandler(): Promise<void> {
    try {
      const cars = await this.carEntityManager.getCarsReadyToProcessingByAuction();
      if (cars.length) {
        const { data } = await this.httpService.axiosRef.post(
          AUCTION_API,
          {
            vins: cars.map((item) => item.vin),
          },
          {
            timeout: 30 * 1000,
          },
        );
        if (!data.result) {
          TelegramLoggerService.sendMessage(`Get car auction data failed.\nError: ${data.error}`, 'auctionManager');
          return;
        }
        const carData = this.mapAuctionData(data);
        await this.carEntityManager.updateCarAuctionType(cars, carData);
        console.log( `[${new Date()}]Income copart: ${data.data?.copart?.length + carData.copart.length}\n Income iaai: ${data.data?.iaai?.length}\nUpdated ${carData.iaai.length + carData.copart.length}`)
        // TelegramLoggerService.sendMessage(
        //   `Income copart: ${data.data?.copart?.length + carData.copart.length}\n Income iaai: ${data.data?.iaai
        //     ?.length}\nUpdated ${carData.iaai.length + carData.copart.length}`,
        //   'auctionManager',
        // );
      }
    } catch (e) {
      e.message = `Get car auction data failed.\n${e.message}`;
      TelegramLoggerService.sendMessage(e, 'auctionManager');
    }
  }

  private mapAuctionData(payload: CarAuctionData): UpdateCarAuctionValidator {
    const result: UpdateCarAuctionValidator = {
      copart: [],
      iaai: [],
    };

    if (payload?.data?.copart?.length) {
      result.copart = payload.data.copart.filter((item) => typeof item === 'string' && item.trim() !== '');
    }
    if (payload?.data?.iaai?.length) {
      result.iaai = payload.data.iaai.filter((item) => typeof item === 'string' && item.trim() !== '');
    }

    result.copart = result.copart.map((i) => i.toUpperCase());
    result.iaai = result.iaai.map((i) => i.toUpperCase());

    return result;
  }
}
