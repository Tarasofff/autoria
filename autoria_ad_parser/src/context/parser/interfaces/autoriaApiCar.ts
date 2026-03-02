export interface AutoriaApiCar {
  siteId: number;
  vin: string | null;
  userSiteId: string;
  linkToView: string | null;
  statusId: number;
  isActive: boolean;
  hiddenVin: string | null;
  USD: number | null;
  UAH: number | null;
  EUR: number | null;
  addDate: Date;
  updateDate: Date | null;
  expireDate: Date | null;
  soldDate: Date | null;
  title: string | null;
  description: string | null;
  year: number | null;
  race: string | null;
  raceInt: number | null;
  fuelName: string | null;
  gearboxName: string | null;
  driveName: string | null;
  isSold: boolean;
  markName: string | null;
  modelName: string | null;
  plateNumber: string | null;
}

// statusId, when buy statusId = 1, maybe not actual statusId
/**
 ACTIVE = 0
 ARCHIVED
 EXPIRED
 DELETED_BY_ADMIN
 AWAIT_FOR_PAYMENT
 OVER_FREE_LIMIT
 DRAFT
 REMOVED_BY_CRON
 AUTO_BUY
 */
