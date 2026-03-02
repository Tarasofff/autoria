import { StopRequesterError } from "./StopRequesterError";

export class DataIsNotArrayError extends StopRequesterError {
  constructor(message: string) {
    super(message);
  }
}
