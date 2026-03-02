import lodash from "lodash";
import { EmptyRequiredFieldError } from "../../error/EmptyRequiredFieldError";

export abstract class Transformer<IncomingData, TransformData> {
  protected incomingData: IncomingData;

  transform(data: IncomingData): TransformData | never {
    this.incomingData = data;
    return this.mapIncomingDataToTransformData();
  }

  abstract mapIncomingDataToTransformData(): TransformData | never;

  protected getValue(fieldName: string, defaultValue = null): any {
    return lodash.get(this.incomingData, fieldName, defaultValue);
  }

  protected getRequiredValue(fieldName: string): any {
    const value = lodash.get(this.incomingData, fieldName);
    if (value === undefined) {
      throw new EmptyRequiredFieldError(
        `Transform Error: field ${fieldName}=${value} is required.`
      );
    }

    return value;
  }

  protected getRequiredValueByObject(object: any, fieldName: string): any {
    const value = lodash.get(object, fieldName);
    if (value === undefined) {
      throw new EmptyRequiredFieldError(
        `Transform Error: field ${fieldName}=${value} is required.`
      );
    }

    return value;
  }

  protected parseDate(fieldName: string, defaultValue = null): Date | null {
    const value = this.getValue(fieldName, defaultValue);
    try {
      if (value) {
        return new Date(value);
      }
    } catch (e) {}

    return defaultValue;
  }
}
