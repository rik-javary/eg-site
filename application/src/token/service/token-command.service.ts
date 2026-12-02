
import {Injectable} from "@nestjs/common";
import {TokenPostingProvider} from "../provider/token-posting.provider.js";
import {TokenPatchingProvider} from "../provider/token-patching.provider.js";
import {PostableTokenDto} from "../dto/postable-token.dto.js";
import {PostedTokenDto} from "../dto/posted-token.dto.js";
import {PatchableTokenDto} from "../dto/patchable-token.dto.js";
import {PatchedTokenDto} from "../dto/patched-token.dto.js";

@Injectable ()
export class TokenCommandService {

  constructor (
    private readonly tokenPostingProvider: TokenPostingProvider,
    private readonly tokenPatchingProvider: TokenPatchingProvider
  ) {}

  public async posting (postableTokenDto: PostableTokenDto): Promise <PostedTokenDto> {
    return await this.tokenPostingProvider.posting (postableTokenDto);
  }

  public async patching (patchableTokenDto: PatchableTokenDto): Promise <PatchedTokenDto> {
    return await this.tokenPatchingProvider.patching (patchableTokenDto);
  }

}
