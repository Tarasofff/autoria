import { MessageType } from "../queue/constants";

export interface ProcessOneMessageInterface {
  id: number;
  type: MessageType.PROCESS_ONE_TYPE;
}

export interface ProcessManyMessageInterface {
  step: number;
  type: MessageType.PROCESS_MANY_TYPE;
}

export type ProcessUnitMessageInterface =
  | ProcessOneMessageInterface
  | ProcessManyMessageInterface;
