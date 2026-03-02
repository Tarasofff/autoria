import { VinReportModule } from './vin-report/vin.report.module';
import { CommonModule } from './common/common.module';
import { Module } from '@nestjs/common';
import { PuppeteerModule } from './puppeteer/puppeteer.module';

@Module({
  imports: [VinReportModule, CommonModule, PuppeteerModule],
  exports: [VinReportModule, CommonModule, PuppeteerModule],
})
export class AppModule {}
