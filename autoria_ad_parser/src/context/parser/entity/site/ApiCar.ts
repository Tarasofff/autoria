import { AutoriaApiCar } from "../../interfaces/autoriaApiCar";
import { Visitor } from "./Visitor";
import { SellerEntity } from "../database/seller.entity";

export class ApiCar extends Visitor implements AutoriaApiCar {
  siteId: number;
  vin: string | null = null;
  EUR: number | null = null;
  UAH: number | null = null;
  USD: number | null = null;
  addDate: Date;
  hiddenVin: string | null = null;
  updateDate: Date | null = null;
  soldDate: Date | null = null;
  expireDate: Date | null = null;
  description: string | null = null;
  driveName: string | null = null;
  fuelName: string | null = null;
  gearboxName: string | null = null;
  isActive: boolean;
  isSold: boolean;
  linkToView: string | null = null;
  markName: string | null = null;
  modelName: string | null = null;
  race: string | null = null;
  raceInt: number | null = null;
  statusId: number;
  title: string | null = null;
  userSiteId: string;
  year: number | null = null;
  plateNumber: string | null = null;
  seller: SellerEntity;
  categoryId = 0;
  categoryTitleEn = "";
}
