import { AutoriaHtmlCar } from "../../interfaces/autoriaHtmlCar";
import { Visitor } from "./Visitor";

export class HtmlCar extends Visitor implements AutoriaHtmlCar {
  additionalDescription: string | null;
  importedFrom: string | null;
  vin: string | null;
}
