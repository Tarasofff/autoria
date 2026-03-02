import { AutoriaApiSeller } from "../../interfaces/autoriaApiSeller";
import { Visitor } from "./Visitor";

export class ApiSeller extends Visitor implements AutoriaApiSeller {
  siteId: number;
  siteName: string;
  city: string | null;
  countOfActiveAuto: number;
  countOfSoldAuto: number;
  email: string | null;
  phone: string | null;
  registeredDate: Date | null;
  type: string | null;
  region: string | null;
}
