
import {Controller, Get} from "@nestjs/common";
import {Authenticated} from "../../eg-site/decorator/authenticated.decorator.js";
import {Authenticator} from "../../eg-site/decorator/authenticator.decorator.js";
import {Authenticatee} from "../../eg-site/enum/authenticatee.enum.js";
import {GettableUserDto} from "../dto/gettable-user.dto.js";
import {GettedUserDto} from "../dto/getted-user.dto.js";

@Controller (`user`)
export class UserQueryController {

  @Get ()
  @Authenticator (Authenticatee.bearer)
  public async getting (@Authenticated () gettableUserDto: GettableUserDto): Promise <GettedUserDto> {
    return {};
  }

}
