import { Visitor } from "./Visitor";
import {
  AutoriaApiCarPhotos,
  Photo
} from "../../interfaces/autoriaApiCarPhotos";

export class ApiCarPhotos extends Visitor implements AutoriaApiCarPhotos {
  photos: CarPhoto[];
}

export class CarPhoto extends Visitor implements Photo {
  siteId: number | null;
  url: string;
}
