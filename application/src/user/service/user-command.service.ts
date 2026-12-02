
import {Injectable} from "@nestjs/common";
import {UserPostingProvider} from "../provider/user-posting.provider.js";
import {PostableUserDto} from "../dto/postable-user.dto.js";
import {PostedUserDto} from "../dto/posted-user.dto.js";

@Injectable ()
export class UserCommandService {

  constructor (private readonly userPostingProvider: UserPostingProvider) {}

  public async posting (postableUserDto: PostableUserDto): Promise <PostedUserDto> {
    return await this.userPostingProvider.posting (postableUserDto);
  }

}
