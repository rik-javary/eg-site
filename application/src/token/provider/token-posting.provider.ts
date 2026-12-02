
import {Repository} from "typeorm";
import {InjectRepository} from "@nestjs/typeorm";
import {Injectable, RequestTimeoutException} from "@nestjs/common";
import {PostableTokenDto} from "../dto/postable-token.dto.js";
import {PostedTokenDto} from "../dto/posted-token.dto.js";
import {User} from "../../user/user.entity.js";

@Injectable ()
export class TokenPostingProvider {

  public async posting (postableTokenDto: PostableTokenDto): Promise <PostedTokenDto> {
    return {accessToken: ``, refreshToken: ``};
  }

}
