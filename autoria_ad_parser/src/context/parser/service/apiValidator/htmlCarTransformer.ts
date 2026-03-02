import { parse, HTMLElement } from "node-html-parser";

import { AutoriaHtmlCar } from "../../interfaces/autoriaHtmlCar";
import { HtmlCar } from "../../entity/site/HtmlCar";

export class HtmlCarTransformer {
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

  transformHtmlToObject(htmlData: string): HtmlCar {
    this.htmlDocument = parse(htmlData);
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
        let vin = href.match(/(?:vin-)(.*)(?:\.html?)/)[1] || "";
        if (vin.length > 25) {
          vin = "";
        }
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
      this.htmlCarData.additionalDescription = JSON.stringify(
        this.additionalDescription
      );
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
