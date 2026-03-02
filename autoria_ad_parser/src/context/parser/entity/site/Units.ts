import { Visitor } from "./Visitor";
import { UnitsInterface } from "../../interfaces/unitsInterface";

export class Units extends Visitor implements Units {
  ids: number[];
  count: number;
}
