import { Injectable } from '@nestjs/common';
import fs from 'fs';
import path from 'path';
import { VehicleService } from '../vehicle/vehicle.service';
import csv from 'csv-parser';
import { LoggerService } from 'src/app/common/service/console-logger/logger.service';
import { CsvVehicle, PreparedVehicle } from 'src/libs/types';

@Injectable()
export class FileService {
  constructor(
    private readonly vehicleService: VehicleService,
    private readonly loggerService: LoggerService,
  ) {}

  private async getFilenames() {
    try {
      return fs.promises.readdir(path.resolve('./upload'));
    } catch (error) {
      this.loggerService.error(`Cant read dir "./upload"`, error?.trace, error?.context);
    }
  }

  async prepareFileData(path: string): Promise<PreparedVehicle[]> {
    return new Promise(async (res, rej) => {
      const vehiclesInfo: PreparedVehicle[] = [];

      const stream = fs.createReadStream(path).pipe(
        csv({
          separator: ';',
          mapHeaders: ({ header, index }) => header.toUpperCase(),
        }),
      );

      stream.on('data', async (data: CsvVehicle) => {
        const preparedVehicle = this.vehicleService.prepareDataForDbFormat(data);
        const isEmptyObject = Object.values(preparedVehicle).every((value) => !value);
        if (!isEmptyObject) {
          vehiclesInfo.push(preparedVehicle);
        }
      });

      stream.on('error', (err: any) => {
        rej(err);
        this.loggerService.error(`Cant read dataset stream`, err?.trace, err?.context);
      });

      stream.on('end', () => {
        res(vehiclesInfo);
      });
    });
  }

  async getFilesPath() {
    const filenameArray = await this.getFilenames();
    const filesPath = [];

    if (filenameArray.length) {
      filenameArray.forEach((originalname) =>
        filesPath.push({
          path: path.resolve(`./upload/${originalname}`),
          originalname,
        }),
      );
    }

    return filesPath;
  }
}
