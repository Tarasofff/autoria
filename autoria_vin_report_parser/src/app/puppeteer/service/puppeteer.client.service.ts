import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { Browser, Page, PuppeteerLaunchOptions, executablePath } from 'puppeteer';
import puppeteer from 'puppeteer-extra';
import appConfig from 'src/config/app/app.config';
import stealthPlugin from 'puppeteer-extra-plugin-stealth';
import path from 'path';
import resourcesPlugin from 'puppeteer-extra-plugin-block-resources';

@Injectable()
export class PuppeteerClientService implements OnModuleInit, OnModuleDestroy {
  private browser: Browser;
  private proxy = appConfig().proxy;

  async onModuleInit() {
    this.browser = await this.launchPuppeteer();
    console.log(`[${new Date().toJSON()}]`,'PuppeteerClient launched');
  }

  async onModuleDestroy() {
    await this.browser?.close();
  }

  async newPage(): Promise<Page> {
    const page = await this.browser.newPage();

    page.setDefaultNavigationTimeout(15 * 1000);

    await page.setViewport({ width: 1920, height: 1000 });

    await page.setExtraHTTPHeaders({
      'User-Agent':
        'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/88.0.4324.146 Safari/537.36',
      Cookie:
        'test_fast_search=3; descriptionHidden=1; extendedSearch=1; showNewFinalPage=1; autoFillingForm=1; show_range_ab=1; buttons_from_backend=1;',
    });

    // await page.authenticate({ username: this.proxy.username, password: this.proxy.password });

    return page;
  }

  private async launchPuppeteer(): Promise<Browser> {
    // const proxy = `--proxy-server=${this.proxy.host}:${this.proxy.port}`;

    const args = [
      '--disable-web-security',
      // Required for Docker version of Puppeteer
      '--no-sandbox',
      '--disable-setuid-sandbox',
      // This will write shared memory files into /tmp instead of /dev/shm,
      // because Docker’s default for /dev/shm is 64MB
      '--disable-dev-shm-usage',
      '--disable-features=IsolateOrigins,site-per-process',
      '--ignore-certificate-errors',
      '--enable-features=NetworkService',
      '--disable-gpu',
      '-–disable-plugins',
      '-–disable-translate',
      '--disable-sync',
      '--no-first-run',
      '--no-zygote',
      '--start-maximized',
    ];

    const launchOptions: PuppeteerLaunchOptions = {
      ignoreHTTPSErrors: true,
      args: [...args], //proxy
      headless: 'new',
      devtools: false,
      executablePath: '/usr/bin/google-chrome', //executablePath()
      userDataDir: path.resolve('src/config/google-chrome'),
    };

    puppeteer.use(
      resourcesPlugin({
        availableTypes: new Set(['document']),
      }),
    );
    puppeteer.use(stealthPlugin());

    return puppeteer.launch(launchOptions);
  }
}
