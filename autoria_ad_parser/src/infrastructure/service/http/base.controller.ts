import { Res } from "@nestjs/common";
import { Response } from "express";

export class BaseController {
  protected errorResponse(message, code, @Res() res: Response) {
    return res.status(code).send({ error: message });
  }
}
