
import {Body, Controller, Post} from "@nestjs/common";
import {UserCommandService} from "../service/user-command.service.js";
import {PostableUserDto} from "../dto/postable-user.dto.js";
import {PostedUserDto} from "../dto/posted-user.dto.js";

@Controller (`/user`)
export class UserCommandController {

  constructor (private readonly userCommandService: UserCommandService) {}

  @Post ()
  public async posting (@Body () postableUserDto: PostableUserDto): Promise <PostedUserDto> {
    return await this.userCommandService.posting (postableUserDto);
  }

}
