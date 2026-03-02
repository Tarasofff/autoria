import { Module } from '@nestjs/common';
import { PuppeteerClientService } from './service/puppeteer.client.service';

@Module({
    imports: [],
    providers: [PuppeteerClientService],
    exports: [PuppeteerClientService]
})
export class PuppeteerModule {}
