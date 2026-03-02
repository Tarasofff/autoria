export interface AutoriaHtmlCar {
  importedFrom: string | null; // from html. check startWith('Пригнан')
  additionalDescription: string | null; // from html
  vin: string | null; // from html
}
