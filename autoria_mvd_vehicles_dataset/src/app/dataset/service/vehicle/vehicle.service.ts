import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Dataset, VehicleInfo } from 'src/database/entities';
import { CsvVehicle, PreparedVehicle, Task } from 'src/libs/types';
import { FindOptionsSelect, FindOptionsWhere, Repository } from 'typeorm';
import { LoggerService } from 'src/app/common/service/console-logger/logger.service';
import { FetchService } from '../fetch/fetch.service';

@Injectable()
export class VehicleService {
  constructor(
    @InjectRepository(VehicleInfo) private readonly vehicleInfoRepository: Repository<VehicleInfo>,
    private readonly loggerService: LoggerService,
    private readonly fetchService: FetchService,
  ) {}

  async checkVehicleByPlateNumber(task: Task) {
    if (task.carId && task.plateNumber) {
      const records = await this.find(
        { plateNumber: task.plateNumber },
        { vin: true, id: true, makeYear: true, brand: true, model: true },
      );

      const data = { carId: task.carId, records };
      await this.fetchService.sendCarData(data);
      console.log(`[${new Date()}] SEND DATA by plate number: ${task.plateNumber}`, data);
    } else {
      this.loggerService.error(`Check car by plate number error: ${task}`);
    }
  }

  private convertCyrillicToLatinPlateNumberUA(str: string) {
    if (!str) return null;

    const prepareString = str.replace(/\s/g, '');

    const regexForSpecialCharacters = /[`/\s/g~!@#$%^&*()_|+\-=?;:'",.<>\{\}\[\]\\\/]/gi;
    const isValidPlateNumber = !regexForSpecialCharacters.test(prepareString);

    if (isValidPlateNumber) {
      const latinSet = ['A', 'B', 'C', 'E', 'H', 'I', 'K', 'M', 'O', 'P', 'T', 'X'];
      const cyrillicSet = ['А', 'В', 'С', 'Е', 'Н', 'І', 'К', 'М', 'О', 'Р', 'Т', 'Х'];

      const arrayOfSymbols = prepareString.toUpperCase().split('');
      const output = [];

      for (const symbol of arrayOfSymbols) {
        if (latinSet.includes(symbol)) {
          output.push(symbol);
        } else if (cyrillicSet.includes(symbol)) {
          const cyrillicIndex = cyrillicSet.indexOf(symbol);
          const latinSymbol = latinSet.at(cyrillicIndex);
          output.push(latinSymbol);
        } else if (!isNaN(Number(symbol))) {
          output.push(symbol);
        } else {
          return str;
        }
      }

      return output.join('');
    } else {
      return str;
    }
  }

  private validateNullableFields(filed: string) {
    return filed && filed.toLowerCase() !== 'null' ? filed : null;
  }

  prepareDataForDbFormat(vehicle: CsvVehicle): PreparedVehicle {
    let plateNumber = null;

    const validPlateNumber = this.validateNullableFields(vehicle?.N_REG_NEW);
    try {
      plateNumber = this.convertCyrillicToLatinPlateNumberUA(validPlateNumber);
    } catch (error) {
      this.loggerService.error(`Convert plate number cyrillic to latin error`, error?.trace, error?.context);
      plateNumber = validPlateNumber;
    }

    return {
      person: this.validateNullableFields(vehicle?.PERSON),
      reg_addr_koatuu: this.validateNullableFields(vehicle?.REG_ADDR_KOATUU),
      operation_code: this.validateNullableFields(vehicle?.OPER_CODE),
      operation_name: this.validateNullableFields(vehicle?.OPER_NAME),
      date_reg: this.validateNullableFields(vehicle?.D_REG),
      department_code: this.validateNullableFields(vehicle?.DEP_CODE),
      department: this.validateNullableFields(vehicle?.DEP),
      brand: this.validateNullableFields(vehicle?.BRAND),
      model: this.validateNullableFields(vehicle?.MODEL),
      vin: this.validateNullableFields(vehicle?.VIN),
      make_year: this.validateNullableFields(vehicle?.MAKE_YEAR),
      color: this.validateNullableFields(vehicle?.COLOR),
      kind: this.validateNullableFields(vehicle?.KIND),
      body: this.validateNullableFields(vehicle?.BODY),
      purpose: this.validateNullableFields(vehicle?.PURPOSE),
      fuel: this.validateNullableFields(vehicle?.FUEL),
      capacity: this.validateNullableFields(vehicle?.CAPACITY),
      own_weight: this.validateNullableFields(vehicle?.OWN_WEIGHT),
      total_weight: this.validateNullableFields(vehicle?.TOTAL_WEIGHT),
      plate_number: plateNumber,
    };
  }

  private prepareInsertData(vehicle: PreparedVehicle) {
    const insert = [];
    for (const key in vehicle) {
      if (vehicle[key]) {
        insert.push(`${key} = "${vehicle[key]}"`);
      }
    }

    return insert;
  }

  async saveArrayOfVehicles(vehicles: PreparedVehicle[], dataset: Dataset) { 
    for (const vehicle of vehicles) {
      const insertData = this.prepareInsertData(vehicle);

      if (insertData.length) {
        await this.vehicleInfoRepository.query(
          `INSERT INTO vehicle_info SET ${insertData.join(', ')}, dataset_id = ${
            dataset.id
          } ON DUPLICATE KEY UPDATE dataset_id = ${dataset.id}`,
        );
      }
    }
  }

  async find(where: FindOptionsWhere<VehicleInfo>, select: FindOptionsSelect<VehicleInfo> = {}) {
    return this.vehicleInfoRepository.find({ where, select });
  }

  async findOne(where: FindOptionsWhere<VehicleInfo>, select: FindOptionsSelect<VehicleInfo> = {}) {
    return this.vehicleInfoRepository.findOne({ where, select });
  }
}
