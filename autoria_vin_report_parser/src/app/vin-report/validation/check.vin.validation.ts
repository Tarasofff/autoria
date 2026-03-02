import { IsNotEmpty, IsNumber } from 'class-validator';
import { CheckVinPayload } from 'src/libs/types';

export class CheckVinValidation implements CheckVinPayload {
  @IsNumber()
  @IsNotEmpty()
  siteId: number;
}
