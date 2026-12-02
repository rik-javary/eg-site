
import {Body, Controller, Post} from "@nestjs/common";
import {PostableUserDto} from "../dto/postable-user.dto.js";
import {PostedUserDto} from "../dto/posted-user.dto.js";

@Controller (`/user`)
export class UserCommandController {

  @Post ()
  public async posting (@Body () postableUserDto: PostableUserDto): Promise <PostedUserDto> {
    return {};
  }

}
