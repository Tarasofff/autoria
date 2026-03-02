import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { delay } from 'rxjs';
import { Dataset } from 'src/database/entities';
import { FindOptionsRelations, FindOptionsWhere, Repository } from 'typeorm';
import { FileService } from '../file/file.service';
import { VehicleService } from '../vehicle/vehicle.service';
import { LoggerService } from 'src/app/common/service/console-logger/logger.service';

@Injectable()
export class DatasetService {
  constructor(
    @InjectRepository(Dataset) private readonly datasetRepository: Repository<Dataset>,
    private readonly fileService: FileService,
    private readonly vehicleService: VehicleService,
    private readonly loggerService: LoggerService,
  ) {}

  async findOne(where: FindOptionsWhere<Dataset>, relations: FindOptionsRelations<Dataset> = {}) {
    return this.datasetRepository.findOne({ where, relations });
  }

  async save(dataset: Partial<Dataset>): Promise<Dataset> {
    return this.datasetRepository.save(dataset);
  }

  async updateDataset(path: string, dataset: Dataset) {
    try {
      const preparedVehicles = await this.fileService.prepareFileData(path);
      const refreshDataset = await this.save({
        id: dataset.id,
        initialCountOfRecordsInFile: preparedVehicles.length,
      });

      if (preparedVehicles.length) {
        await this.vehicleService.saveArrayOfVehicles(preparedVehicles, refreshDataset);
      }

      await this.save({
        id: refreshDataset.id,
        isUploaded: 1,
      });
    } catch (error) {
      this.loggerService.error(`Update dataset error`, error?.trace, error?.context);
    }
  }

  async onApplicationRun() {
    for (;;) {
      const filesPath = await this.fileService.getFilesPath();

      if (filesPath.length) {
        for (const file of filesPath) {
          const { path, originalname } = file;

          const existDataset = await this.findOne({ name: originalname });
          if (!existDataset) {
            const dataset = await this.save({ name: originalname, path });
            await this.updateDataset(path, dataset);
          } else if (!existDataset.isUploaded) {
            await this.updateDataset(path, existDataset);
          }
        }
      }

      await delay(300000);
    }
  }
}
