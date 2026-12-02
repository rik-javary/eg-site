
import {Controller, Get} from "@nestjs/common";
import {AppService} from "./app.service.js";
import {Authenticator} from "./eg-site/decorator/authenticator.decorator.js";
import {Authenticatee} from "./eg-site/enum/authenticatee.enum.js";

@Controller ()
export class AppController {

  constructor (private readonly appService: AppService) {}

  @Get ()
  @Authenticator (Authenticatee.anon)
  public async getHello (): Promise <string> {
    return this.appService.getHello ();
  }

}
