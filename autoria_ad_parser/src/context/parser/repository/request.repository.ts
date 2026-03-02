import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { getRepository, Repository } from "typeorm";

import { RequestEntity } from "../entity/database/requester/request.entity";

@Injectable()
export class RequestRepository {
  constructor(
    @InjectRepository(RequestEntity)
    private readonly requestRepository: Repository<RequestEntity>
  ) {}

  async getLast() {
    return await this.requestRepository.findOne({
      order: {
        id: "DESC"
      }
      // take: 1
    });
  }

  async create(url: string) {
    let request = new RequestEntity();
    request.sentAt = new Date();
    request.url = url;
    return this.requestRepository.save(request);
  }

  static createInstance(): RequestRepository {
    return new RequestRepository(getRepository(RequestEntity));
  }
}
