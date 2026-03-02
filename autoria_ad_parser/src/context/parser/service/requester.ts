import { Injectable } from "@nestjs/common";
import axios from "axios";
import { getRandom as getRandomUserAgent } from "random-useragent";
import { RequesterRepository } from "../repository/requester.repository";
import { InactiveRequesterError } from "../error/InactiveRequesterError";
import { RequestToSiteFailedError } from "../error/RequestToSiteFailedError";
import { RequestRepository } from "../repository/request.repository";
import agent from "src/infrastructure/proxy-agent/proxy.agent";
import { StopRequesterError } from "../error/StopRequesterError";
import { LoggerService } from "src/infrastructure/logger/logger.service";

const delay = (ms: number) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

@Injectable()
export class Requester {
  private readonly skipErrorStatuses = [404, 503, 504];
  private initialAttemptsCount = 5;
  private proxyAttempts = this.initialAttemptsCount;

  constructor(
    private readonly requesterRepository: RequesterRepository,
    private readonly requestRepository: RequestRepository
  ) {}

  async sendGetRequest(url: string): Promise<any | never> {
    await this.regulateMultiThreads(url);
    const userAgent = getRandomUserAgent();

    await this.regulate();

    try {
      const { data } = await axios.get(url, {
        headers: {
          "User-Agent": userAgent
        },
        httpsAgent: agent,
        timeout: 30000
      });

      this.proxyAttempts = this.initialAttemptsCount;

      return data;
    } catch (e) {
      if (e?.code === "ECONNRESET") {
        --this.proxyAttempts;

        if (!this.proxyAttempts) {
          LoggerService.error(e);
          this.proxyAttempts = this.initialAttemptsCount;
        }

        await delay(15000);
        return this.sendGetRequest(url);
      }

      console.log(`ERROR: ${e}`);

      if (!this.skipErrorStatuses.includes(e?.response?.status)) {
        throw new RequestToSiteFailedError(
          `Url: ${url};\n Error:` + e.toString()
        );
      }
    }
  }

  async regulate(): Promise<void | never> {
    let requester = await this.requesterRepository.get();
    if (!requester) {
      requester = await this.requesterRepository.create();
    }
    if (!requester.isActive) {
      throw new InactiveRequesterError("Requester is inactive.");
    }

    const sleepValue =
      (60 / requester.requestsPerMinute) * 1000 -
      (Date.now() - requester.sentAt.getTime());

    if (sleepValue > 0) {
      await delay(sleepValue);
    }

    await this.requesterRepository.incrementRequest(requester);
  }

  async regulateMultiThreads(url: string) {
    let lastRequest = await this.requestRepository.getLast();
    if (!lastRequest) {
      await this.requestRepository.create(url);

      return;
    }

    // 360 = requests per minute
    const sleepValue =
      (60 / 360) * 1000 - (Date.now() - lastRequest.sentAt.getTime());

    if (sleepValue > 0) {
      await delay(sleepValue);
    }

    await this.requestRepository.create(url);
  }

  async stop() {
    await this.requesterRepository.stopRequester();
  }

  static createInstance(): Requester {
    return new Requester(
      RequesterRepository.createInstance(),
      RequestRepository.createInstance()
    );
  }
}
