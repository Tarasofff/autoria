export enum VinCheckStatus {
  IN_PROCESS = "in_process",
  EXPIRED = "expired",
  SEND_REQUEST_FAILED = "send_request_failed",
  CHECKED = "checked"
}

export interface UpdateCarVinPayload {
  carId: number;
  vin: string;
}

export interface UpdateCarVinByAutoriaPayload {
  siteId: number;
  vin: string | null;
}

export interface MvdVehicleRecord {
  vin: string;
  id: number;
  makeYear: string;
  brand: string;
  model: string;
}

export interface MvdVehicleInfo {
  carId: number;
  records?: MvdVehicleRecord[];
}
