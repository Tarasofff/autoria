import { IsString } from 'class-validator';

export class UpdateCarAuctionValidator {
  @IsString({ each: true })
  iaai: string[];

  @IsString({ each: true })
  copart: string[];
}
