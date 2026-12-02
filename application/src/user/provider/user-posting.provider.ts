
import {Injectable, PreconditionFailedException} from "@nestjs/common";
import {PostableUserDto} from "../dto/postable-user.dto.js";
import {PostedUserDto} from "../dto/posted-user.dto.js";

@Injectable ()
export class UserPostingProvider {

  public async posting (postableUserDto: PostableUserDto): Promise <PostedUserDto> {
    return {id: 1, mail: postableUserDto.mail};
  }

}
