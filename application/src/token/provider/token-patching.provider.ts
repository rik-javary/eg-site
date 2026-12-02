
import {Injectable, UnprocessableEntityException} from "@nestjs/common";
import {SignedPayload} from "../../eg-site/type/signed-payload.type.js";
import {SigningUtility} from "../../eg-site/utility/signing.utility.js";
import {PatchableTokenDto} from "../dto/patchable-token.dto.js";
import {PatchedTokenDto} from "../dto/patched-token.dto.js";

export const tokenPatching422a: string = `the signing utility threw when payload-signing`;

@Injectable ()
export class TokenPatchingProvider {

  constructor (
    private readonly signingUtility: SigningUtility
  ) {}

  public async patching (patchableTokenDto: PatchableTokenDto): Promise <PatchedTokenDto> {
    const signedPayload: SignedPayload = await this.signedPayloadOr422a (patchableTokenDto);
    return {accessToken: ``, refreshToken: ``};
  }

  private async signedPayloadOr422a (patchableTokenDto: PatchableTokenDto): Promise <SignedPayload> {
    try {return await this.signingUtility.signedPayload (patchableTokenDto.refreshToken);}
    catch (error: unknown) {throw new UnprocessableEntityException (`${tokenPatching422a} for: ${patchableTokenDto.refreshToken}`);}
  }

}
