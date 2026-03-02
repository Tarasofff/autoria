import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { LoggerService } from 'src/app/common/service/console-logger/logger.service';
import { VehicleInfo } from 'src/database/entities';

@Injectable()
export class FetchService {
  constructor(
    private readonly httpService: HttpService,
    private readonly loggerService: LoggerService,
  ) {}

  async sendCarData(data: { carId: number, records: Partial<VehicleInfo[]>}) {
    const url = 'http://136.243.142.25:9091/api/car/update/vin';
    try {
      await this.httpService.axiosRef.post(url, data);
    } catch (error) {
      this.loggerService.error(`Send data error:`, error?.trace, error?.context);
    }
  }
}
