import cheerio from "cheerio";
import { ApiSeller } from "src/context/parser/entity/site/ApiSeller";
import { Transformer } from "../Transformer";

export class HtmlResponseToSellerTransformer extends Transformer<
  string,
  ApiSeller
> {
  mapIncomingDataToTransformData(): ApiSeller {
    const seller = new ApiSeller();
    const extractSellerData = this.parseSeller(this.incomingData);

    seller.siteName = extractSellerData.siteName;
    seller.registeredDate = extractSellerData.registeredDate;
    seller.countOfActiveAuto = extractSellerData.countOfActiveAuto;
    seller.countOfSoldAuto = extractSellerData.countOfSoldAuto;
    seller.type = extractSellerData.type;
    seller.region = extractSellerData.region;
    seller.city = extractSellerData.city;

    return seller;
  }

  private extractDataFromString(str: string, fieldToExtract: string) {
    const separateVariables = str
      ?.split(";")
      ?.find(el => el?.includes(fieldToExtract))
      ?.split("=");

    return separateVariables[separateVariables.length - 1]?.trim();
  }

  private removeDoubleQuotes(str: string) {
    return str.replace(/^"|"$/g, "");
  }

  private parseSeller(siteDataHTML: string): ApiSeller {
    const $ = cheerio.load(siteDataHTML);

    const dateReg = /^\d{2}[./-]\d{2}[./-]\d{4}$/;
    const numberReg = /\d+/;

    const $user = $("#userInfoBlock");

    const $ria = $("#leftPanelMobile");
    const script = $ria.find("script").html();

    const name = $user
      .find(".seller_info .seller_info_name")
      .text()
      .trim();

    const sellerInfo = ({
      siteName: name || "",
      registeredDate: "",
      countOfActiveAuto: 0,
      countOfSoldAuto: 0,
      region: null,
      city: "",
      type: ""
    } as unknown) as ApiSeller;

    if (
      script &&
      script.includes("window.ria.advertisementState") &&
      script.includes("window.ria.advertisementCity") &&
      script.includes("window.ria.userType")
    ) {
      sellerInfo.region =
        this.removeDoubleQuotes(
          this.extractDataFromString(script, "advertisementState")
        ) || null;
      sellerInfo.city =
        this.removeDoubleQuotes(
          this.extractDataFromString(script, "advertisementCity")
        ) || "";
      sellerInfo.type =
        this.removeDoubleQuotes(
          this.extractDataFromString(script, "userType")
        ) || "";
    }

    const $ul = $user.find("ul");
    const $li = $ul.find("li");

    $li.each((index, element) => {
      const $el = $(element);

      const countOfSoldAuto = $el.text().trim();
      if (
        countOfSoldAuto?.includes("Продано") &&
        countOfSoldAuto.match(numberReg)
      ) {
        sellerInfo.countOfSoldAuto = parseInt(
          countOfSoldAuto.match(numberReg)[0]
        );
      }

      const registeredDateAttr = $el
        .find("span[data-tooltip]")
        ?.attr("data-tooltip")
        ?.trim();
      if (
        registeredDateAttr &&
        (registeredDateAttr.includes("Продавець зареєстрований") ||
          registeredDateAttr.includes("Продавец зарегистрирован"))
      ) {
        const dateSeparate = registeredDateAttr?.split(" ");
        const date = dateSeparate.length
          ? dateSeparate[dateSeparate.length - 1]?.trim()
          : null;
        if (date && dateReg.test(date)) {
          sellerInfo.registeredDate = (this.dateFormat(
            date
          ) as unknown) as Date;
        }
      }
    });

    const countOfActiveAuto = $li
      .find(".activeAutosLink")
      ?.text()
      ?.trim();
    if (countOfActiveAuto?.length && countOfActiveAuto.match(numberReg)) {
      sellerInfo.countOfActiveAuto = parseInt(
        countOfActiveAuto.match(numberReg)[0]
      );
    }

    return sellerInfo;
  }

  private dateFormat(str: string): string {
    const date = str.split(".");
    const yyyy = date[2];
    const mm = date[1];
    const dd = date[0];
    return `${yyyy}/${mm}/${dd}`;
  }
}
