export interface CsvVehicle {
  PERSON?: string;
  REG_ADDR_KOATUU?: string;
  OPER_CODE?: string;
  OPER_NAME?: string;
  D_REG?: string;
  DEP_CODE?: string;
  DEP?: string;
  BRAND?: string;
  MODEL?: string;
  VIN?: string;
  MAKE_YEAR?: string;
  COLOR?: string;
  KIND?: string;
  BODY?: string;
  PURPOSE?: string;
  FUEL?: string;
  CAPACITY?: string;
  OWN_WEIGHT?: string;
  TOTAL_WEIGHT?: string;
  N_REG_NEW?: string;
}

export interface PreparedVehicle {
  person: string | null;
  reg_addr_koatuu: string | null;
  operation_code: string | null;
  operation_name: string | null;
  date_reg: string | null;
  department_code: string | null;
  department: string | null;
  brand: string | null;
  model: string | null;
  vin: string | null;
  make_year: string | null;
  color: string | null;
  kind: string | null;
  body: string | null;
  purpose: string | null;
  fuel: string | null;
  capacity: string | null;
  own_weight: string | null;
  total_weight: string | null;
  plate_number: string | null;
}
