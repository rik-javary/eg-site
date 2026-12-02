
import {Injectable, PreconditionFailedException} from "@nestjs/common";
import {PostableUserDto} from "../dto/postable-user.dto.js";
import {PostedUserDto} from "../dto/posted-user.dto.js";

export const userPosting412a: string = `the password and its confirmation do not match`;

@Injectable ()
export class UserPostingProvider {

  public async posting (postableUserDto: PostableUserDto): Promise <PostedUserDto> {
    await this.confirmWordConfEqualityOr412a (postableUserDto);
    return {id: 1, mail: postableUserDto.mail};
  }

  private async confirmWordConfEqualityOr412a (postableUserDto: PostableUserDto): Promise <void> {
    if (postableUserDto.word === postableUserDto.conf) return;
    else throw new PreconditionFailedException (`${userPosting412a} for: ${postableUserDto.mail}`);
  }

}
