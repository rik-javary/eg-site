
import {Injectable} from "@nestjs/common";
import {TokenPostingProvider} from "../provider/token-posting.provider.js";
import {PostableTokenDto} from "../dto/postable-token.dto.js";
import {PostedTokenDto} from "../dto/posted-token.dto.js";

@Injectable ()
export class TokenCommandService {

  constructor (private readonly tokenPostingProvider: TokenPostingProvider) {}

  public async posting (postableTokenDto: PostableTokenDto): Promise <PostedTokenDto> {
    return await this.tokenPostingProvider.posting (postableTokenDto);
  }

}
