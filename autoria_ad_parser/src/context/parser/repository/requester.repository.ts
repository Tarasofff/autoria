import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { getRepository, Repository } from "typeorm";

import { RequesterEntity } from "../entity/database/requester/requester.entity";

@Injectable()
export class RequesterRepository {
  constructor(
    @InjectRepository(RequesterEntity)
    private readonly requesterRepository: Repository<RequesterEntity>
  ) {}

  async get() {
    return await this.requesterRepository.findOne();
  }

  async incrementRequest(requester: RequesterEntity): Promise<void | never> {
    requester.sentAt = new Date();
    await this.requesterRepository.save(requester);
  }

  async stopRequester() {
    let requester = await this.get();
    requester.isActive = false;
    await this.requesterRepository.save(requester);
  }

  async create() {
    let requester = new RequesterEntity();
    requester.requestsPerMinute = 360;
    requester.isActive = true;
    requester.sentAt = new Date();

    return this.requesterRepository.save(requester);
  }

  static createInstance(): RequesterRepository {
    return new RequesterRepository(getRepository(RequesterEntity));
  }
}
