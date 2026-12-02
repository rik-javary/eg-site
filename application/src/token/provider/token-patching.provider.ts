
import {Injectable, RequestTimeoutException, UnprocessableEntityException} from "@nestjs/common";
import {SignedPayload} from "../../eg-site/type/signed-payload.type.js";
import {SigningUtility} from "../../eg-site/utility/signing.utility.js";
import {PatchableTokenDto} from "../dto/patchable-token.dto.js";
import {PatchedTokenDto} from "../dto/patched-token.dto.js";
import {InjectRepository} from "@nestjs/typeorm";
import {Repository} from "typeorm";
import {User} from "../../user/user.entity.js";
import {Signable} from "../../eg-site/type/signable.type.js";
import {SignedToken} from "../../eg-site/type/signed-token.type.js";

export const tokenPatching422a: string = `the signing utility threw when payload-signing`;
export const tokenPatching408a: string = `the user repository threw when finding`;
export const tokenPatching422b: string = `the user mail was not found`;
export const tokenPatching422c: string = `the signing utility threw when token-signing`;

@Injectable ()
export class TokenPatchingProvider {

  constructor (
    @InjectRepository (User) private readonly userRepository: Repository <User>,
    private readonly signingUtility: SigningUtility
  ) {}

  public async patching (patchableTokenDto: PatchableTokenDto): Promise <PatchedTokenDto> {
    const signedPayload  : SignedPayload   = await this.signedPayloadOr422a (patchableTokenDto);
    const users          : User []         = await this.usersOr408 (signedPayload);
    const user           : User            = await this.userOr422b (signedPayload, users);
    const signee         : Signable        = await this.signable (user);
    const signedToken    : SignedToken     = await this.signedTokenOr422c (signedPayload, signee);
    const patchedTokenDto: PatchedTokenDto = await this.patchedTokenDto (signedToken);
    return patchedTokenDto;
  }

  private async signedPayloadOr422a (patchableTokenDto: PatchableTokenDto): Promise <SignedPayload> {
    try {return await this.signingUtility.signedPayload (patchableTokenDto.refreshToken);}
    catch (error: unknown) {throw new UnprocessableEntityException (`${tokenPatching422a} for: ${patchableTokenDto.refreshToken}`);}
  }

  private async usersOr408 (signedPayload: SignedPayload): Promise <User []> {
    try {return await this.userRepository.find ({where: {id: signedPayload.sub}});}
    catch (error: unknown) {throw new RequestTimeoutException (`${tokenPatching408a} for: ${signedPayload.sub}`);}
  }

  private async userOr422b (signedPayload: SignedPayload, users: User []): Promise <User> {
    if (users.length === 0) throw new UnprocessableEntityException (`${tokenPatching422b} for: ${signedPayload.sub}`);
    else return users [0];
  }

  private async signable (user: User): Promise <Signable> {
    return {id: user.id, mail: user.mail, admin: false};
  }

  private async signedTokenOr422c (signedPayload: SignedPayload, signee: Signable): Promise <SignedToken> {
    try {return await this.signingUtility.signedToken (signee);}
    catch (error: unknown) {throw new UnprocessableEntityException (`${tokenPatching422c} for: ${signedPayload.sub}`);}
  }

  private async patchedTokenDto (signedToken: SignedToken): Promise <PatchedTokenDto> {
    return {accessToken: signedToken.accessToken, refreshToken: signedToken.refreshToken};
  }

}
