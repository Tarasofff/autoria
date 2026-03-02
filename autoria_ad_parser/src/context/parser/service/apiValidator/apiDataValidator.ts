import axios from "axios";
import * as yup from "yup";

import { TelegramLogger } from "../../../../infrastructure/logger/telegramLogger";
import { HtmlCarTransformer } from "./htmlCarTransformer";

const apiCarSchema = yup.object().shape({
  checkedVin: yup.object().shape({
    vin: yup.string().nullable(true)
  }),
  userId: yup.string().required(),
  linkToView: yup.string().nullable(true),
  USD: yup.number().nullable(true),
  UAH: yup.number().nullable(true),
  EUR: yup.number().nullable(true),
  addDate: yup.string().nullable(true),
  soldDate: yup.string().nullable(true),
  markName: yup.string().nullable(true),
  modelName: yup.string().nullable(true),
  plateNumber: yup.string().nullable(true),
  autoData: yup.object().shape({
    active: yup.boolean().required(),
    autoId: yup.number().required(),
    title: yup.string().nullable(true),
    description: yup.string().nullable(true),
    year: yup.number().nullable(true),
    raceInt: yup.number().nullable(true),
    fuelName: yup.string().nullable(true),
    gearboxName: yup.string().nullable(true),
    driveName: yup.string().nullable(true),
    isSold: yup.boolean().required()
  })
});

const apiSellerSchema = yup.object().shape({
  userData: yup.object().shape({
    user_id: yup.string().required(),
    name: yup.string().nullable(true),
    email: yup.string().nullable(true),
    registered_date: yup.string().nullable(true)
  }),
  countOfActiveAuto: yup.number().required(),
  countOfSoldAuto: yup.number().required(),
  phones: yup.array().of(
    yup.object().shape({
      phone: yup.string().nullable(true)
    })
  ),
  city: yup.object().shape({
    name: yup.string().nullable(true)
  }),
  type: yup.string().required()
});

const carPhotosSchema = yup.object().shape({
  photo: yup.array().of(
    yup.object().shape({
      id: yup.number().required(),
      small: yup.string().nullable(true),
      mid: yup.string().nullable(true),
      large: yup.string().nullable(true),
      huge: yup.string().nullable(true)
    })
  )
});

const htmlCarSchema = yup.object().shape({
  importedFrom: yup.string().nullable(true),
  additionalDescription: yup.string().nullable(true),
  vin: yup.string().nullable(true)
});

export class ApiDataValidator {
  static async validateAllApiData(): Promise<void> {
    try {
      const carId = await this.getFirstCarId();

      const carData = await this.getApiCarData(carId);
      await this.validateApiCar(carData);

      const carPhotos = await this.getApiCarPhoto(carId);
      await this.validateApiCarPhoto(carPhotos);

      const htmlCarData = await this.getHTMLCarData(carData.linkToView);
      await this.validateHTMLCar(htmlCarData);
    } catch (e) {
      TelegramLogger.sendMessage(e, "observer");
    }
  }

  static async getFirstCarId(): Promise<string | never> {
    const { data } = await axios.get(
      `https://auto.ria.com/api/search/auto?indexName=auto,order_auto,newauto_search&page=0&with_last_id=2&countpage=20&year[0].gte=2005`
    );
    const firstCarId = data?.result?.search_result?.ids[0];
    if (!firstCarId) {
      throw new Error(`Fetch first api car failed. Car id = ${firstCarId}`);
    }
    return firstCarId;
  }

  static async getApiCarData(siteIdentifier: string): Promise<any> {
    const { data } = await axios.get(
      `https://auto.ria.com/demo/bu/searchPage/v2/view/auto/${siteIdentifier}?lang_id=2`
    );
    return data;
  }

  static async getHTMLCarData(siteIdentifier: string): Promise<string> {
    const { data } = await axios.get(`https://auto.ria.com${siteIdentifier}`);
    return data;
  }

  static async getApiCarPhoto(siteIdentifier: string): Promise<any> {
    const { data } = await axios.get(
      `https://auto.ria.com/demo/bu/finalPage/photos/${siteIdentifier}?langId=2`
    );
    return data;
  }

  static async validateApiCar(data: any): Promise<any> {
    apiCarSchema.validateSync(data);
  }

  static async validateHTMLCar(data: any): Promise<any> {
    const htmlCarTransformer = new HtmlCarTransformer();
    const mappedHtmlCarData = await htmlCarTransformer.transformHtmlToObject(
      data
    );
    htmlCarSchema.validateSync(mappedHtmlCarData);
  }

  static async validateApiCarPhoto(data: any): Promise<any> {
    carPhotosSchema.validateSync(data);
  }

  static async validateApiSeller(data: any): Promise<any> {
    apiSellerSchema.validateSync(data);
  }
}
