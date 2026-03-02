import { Controller, Res, HttpStatus, Get, Param } from "@nestjs/common";
import { Response } from "express";

import { BaseController } from "../../infrastructure/service/http/base.controller";

@Controller()
export class AppController extends BaseController {
  @Get("robots.txt")
  async robots(@Res() res: Response) {
    return res.status(HttpStatus.OK).send("User-agent: *\nDisallow: /");
  }

  @Get()
  async index(@Res() res: Response) {
    return res.status(HttpStatus.OK).send();
  }
}
