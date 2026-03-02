import { Module } from '@nestjs/common';
import { CommonModule } from '../common/common.module';
import { VinController } from './controller/vin.controller';
import { VinService } from './service/vin.service';
import { PuppeteerModule } from '../puppeteer/puppeteer.module';

@Module({
  imports: [CommonModule, PuppeteerModule],
  controllers: [VinController],
  providers: [VinService],
})
export class VinReportModule {}
