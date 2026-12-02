
import {Injectable} from "@nestjs/common";
import {PostableTokenDto} from "../dto/postable-token.dto.js";
import {PostedTokenDto} from "../dto/posted-token.dto.js";

@Injectable ()
export class TokenPostingProvider {

  public async posting (postableTokenDto: PostableTokenDto): Promise <PostedTokenDto> {
    return {};
  }

}
