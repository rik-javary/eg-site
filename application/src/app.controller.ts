
import {Controller, Get} from "@nestjs/common";
import {AppService} from "./app.service.js";
import {Authenticator} from "./eg-site/decorator/authenticator.decorator.js";

@Controller ()
export class AppController {

  constructor (private readonly appService: AppService) {}

  @Get ()
  @Authenticator ()
  public async getHello (): Promise <string> {
    return this.appService.getHello ();
  }

}
