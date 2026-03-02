export interface AutoriaApiSeller {
  siteId: number;
  siteName: string;
  countOfActiveAuto: number;
  countOfSoldAuto: number;
  email: string | null;
  registeredDate: Date | null;
  phone: string | null;
  city: string | null;
  type: string | null;
  region: string | null;
}
