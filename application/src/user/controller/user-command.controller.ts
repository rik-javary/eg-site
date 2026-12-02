
import {Body, Controller, Post} from "@nestjs/common";
import {UserCommandService} from "../service/user-command.service.js";
import {PostableUserDto} from "../dto/postable-user.dto.js";
import {PostedUserDto} from "../dto/posted-user.dto.js";
import {Authenticator} from "../../eg-site/decorator/authenticator.decorator.js";
import {Authenticatee} from "../../eg-site/enum/authenticatee.enum.js";

@Controller (`/user`)
export class UserCommandController {

  constructor (private readonly userCommandService: UserCommandService) {}

  @Post ()
  @Authenticator (Authenticatee.anon)
  public async posting (@Body () postableUserDto: PostableUserDto): Promise <PostedUserDto> {
    return await this.userCommandService.posting (postableUserDto);
  }

}
