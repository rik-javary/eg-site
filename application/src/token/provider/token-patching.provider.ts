
import {Injectable} from "@nestjs/common";
import {PatchableTokenDto} from "../dto/patchable-token.dto.js";
import {PatchedTokenDto} from "../dto/patched-token.dto.js";

@Injectable ()
export class TokenPatchingProvider {

  public async patching (patchableTokenDto: PatchableTokenDto): Promise <PatchedTokenDto> {
    return {accessToken: ``, refreshToken: ``};
  }

}
