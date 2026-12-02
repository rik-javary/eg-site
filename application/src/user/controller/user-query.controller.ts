
import {Controller, Get} from "@nestjs/common";
import {Authenticated} from "../../eg-site/decorator/authenticated.decorator.js";
import {Authenticator} from "../../eg-site/decorator/authenticator.decorator.js";
import {Authenticatee} from "../../eg-site/enum/authenticatee.enum.js";
import {type GettableUserDto} from "../dto/gettable-user.dto.js";
import {GettedUserDto} from "../dto/getted-user.dto.js";
import {UserQueryService} from "../service/user-query.service.js";

@Controller (`user`)
export class UserQueryController {

  constructor (private readonly userQueryService: UserQueryService) {}

  @Get ()
  @Authenticator (Authenticatee.bearer)
  public async getting (@Authenticated () gettableUserDto: GettableUserDto): Promise <GettedUserDto> {
    return await this.userQueryService.getting (gettableUserDto);
  }

}
