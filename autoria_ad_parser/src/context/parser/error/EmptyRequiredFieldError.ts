import { StopRequesterError } from "./StopRequesterError";

export class EmptyRequiredFieldError extends StopRequesterError {
  constructor(message: string) {
    super(message);
  }
}
