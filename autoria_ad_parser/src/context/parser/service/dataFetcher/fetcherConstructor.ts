import { Injectable } from "@nestjs/common";

import { Requester } from "../requester";

@Injectable()
export class FetcherConstructor {
  constructor(protected readonly requester: Requester) {}
}
