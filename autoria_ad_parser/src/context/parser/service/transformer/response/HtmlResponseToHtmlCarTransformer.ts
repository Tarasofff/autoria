import { parse, HTMLElement } from "node-html-parser";

import { Transformer } from "../Transformer";
import { HtmlCar } from "../../../entity/site/HtmlCar";
import { AutoriaHtmlCar } from "../../../interfaces/autoriaHtmlCar";

export class HtmlResponseToHtmlCarTransformer extends Transformer<
  string,
  HtmlCar
> {
  private htmlDocument: HTMLElement;
  private additionalDescription: {
    field: string;
    value: string;
  }[] = [];
  private htmlCarData: AutoriaHtmlCar = {
    importedFrom: null,
    additionalDescription: null,
    vin: null
  };

  mapIncomingDataToTransformData(): HtmlCar {
    this.htmlDocument = parse(this.incomingData);
    this.setImportedFrom();
    this.setVin();
    this.setMainDescription();
    this.setVinCheckedDescription();
    this.setAdditionalDescriptionToHtmlCarData();

    const car = new HtmlCar();
    car.importedFrom = this.htmlCarData.importedFrom;
    car.additionalDescription = this.htmlCarData.additionalDescription;
    car.vin = this.htmlCarData.vin;

    return car;
  }

  private setImportedFrom() {
    const text =
      this.htmlDocument.querySelector("main.auto-content ul.label-param li")
        ?.text || "";
    if (text.startsWith("Пригнан") || text.startsWith("Пригнаний")) {
      this.htmlCarData.importedFrom = text;
    }
  }

  private setVin() {
    const node = this.htmlDocument.querySelector(
      `main.auto-content .vin-checked .technical-info a[href*="bidfax"]`
    );
    if (node) {
      const href = node.getAttribute("href");
      if (typeof href === "string") {
        const vin = href.match(/(?:vin-)(.*)(?:\.html?)/)[1] || "";
        this.htmlCarData.vin = vin.toUpperCase() || null;
      }
    }
  }

  private setVinCheckedDescription() {
    const nodes = this.htmlDocument.querySelectorAll(
      "main.auto-content .vin-checked .technical-info dl dd"
    );
    nodes.forEach(element => {
      this.parseElementDescription(element);
    });
  }

  private setMainDescription() {
    const nodes = this.htmlDocument.querySelectorAll(
      "main.auto-content .description-car dl dd"
    );
    nodes.forEach(element => {
      if (!element.classNames.includes("additional-data")) {
        this.parseElementDescription(element);
      }
    });
  }

  private setAdditionalDescriptionToHtmlCarData() {
    if (this.additionalDescription.length > 0) {
      this.validateLengthAdditionalDescription();
      this.htmlCarData.additionalDescription = JSON.stringify(
        this.additionalDescription
      );
    }
  }

  private validateLengthAdditionalDescription() {
    const additionalDescription = JSON.stringify(this.additionalDescription);
    if (additionalDescription.length > 4096) {
      this.additionalDescription.pop();
      this.validateLengthAdditionalDescription();
    }
  }

  private parseElementDescription(element: HTMLElement) {
    const field = element.querySelector(".label")?.text;
    const value = element.querySelector(".argument")?.text;

    if (field && value) {
      this.additionalDescription.push({
        field,
        value
      });
    }
  }
}
