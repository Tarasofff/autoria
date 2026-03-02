import { StopRequesterError } from "./StopRequesterError";

export class ClearNotEmptyFieldError extends StopRequesterError {
  constructor(message: string) {
    super(message);
  }
}
