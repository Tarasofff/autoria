import { Transformer } from "../Transformer";
import { ApiCarPhotos, CarPhoto } from "../../../entity/site/ApiCarPhotos";
import { AutoriaApiCarPhotosResponse } from "../../../interfaces/response/autoriaApiCarPhotosResponse";
import { DataIsNotArrayError } from "../../../error/DataIsNotArrayError";

export class ResponseToApiCarPhotosTransformer extends Transformer<
  AutoriaApiCarPhotosResponse,
  ApiCarPhotos
> {
  mapIncomingDataToTransformData(): ApiCarPhotos {
    const photos = this.getRequiredValue("photo");
    const parsedPhotos: CarPhoto[] = [];

    if (!Array.isArray(photos)) {
      throw new DataIsNotArrayError(
        `Transform car photos failed: photos must be an array.`
      );
    }

    photos.forEach(photo => {
      const carPhoto = new CarPhoto();
      carPhoto.siteId = this.getRequiredValueByObject(photo, "id");
      carPhoto.url = this.getRequiredValueByObject(photo, "huge");

      parsedPhotos.push(carPhoto);
    });

    const apiCarPhotos = new ApiCarPhotos();
    apiCarPhotos.photos = parsedPhotos;

    return apiCarPhotos;
  }
}
