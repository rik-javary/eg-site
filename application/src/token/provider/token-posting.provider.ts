
import {Repository} from "typeorm";
import {InjectRepository} from "@nestjs/typeorm";
import {BadRequestException, Injectable, RequestTimeoutException, UnprocessableEntityException} from "@nestjs/common";
import {Signable} from "../../eg-site/type/signable.type.js";
import {SignedToken} from "../../eg-site/type/signed-token.type.js";
import {SigningUtility} from "../../eg-site/utility/signing.utility.js";
import {HashingUtility} from "../../eg-site/utility/hashing.utility.js";
import {PostableTokenDto} from "../dto/postable-token.dto.js";
import {PostedTokenDto} from "../dto/posted-token.dto.js";
import {User} from "../../user/user.entity.js";

export const tokenPosting408a: string = `the user repository threw when finding`;
export const tokenPosting422a: string = `the user mail was not found`;
export const tokenPosting422b: string = `the hashing utility threw comparing`;
export const tokenPosting400a: string = `the user word is incorrect`;
export const tokenPosting422c: string = `the signing utility threw when signing`;

@Injectable ()
export class TokenPostingProvider {

  constructor (
    @InjectRepository (User)
    private readonly userRepository: Repository <User>,
    private readonly hashingUtility: HashingUtility,
    private readonly signingUtility: SigningUtility
  ) {}

  public async posting (postableTokenDto: PostableTokenDto): Promise <PostedTokenDto> {
    const users            : User []        = await this.usersOr408a (postableTokenDto);
    const user             : User           = await this.userOr422a (postableTokenDto, users);
    const wordSatisfiesHash: boolean        = await this.wordSatisfiesHashOr422b (postableTokenDto, user);
    await this.acceptWordsOr400a (postableTokenDto, wordSatisfiesHash);
    const signee           : Signable       = await this.signable (user);
    const signedToken      : SignedToken    = await this.signedTokenOr422c (postableTokenDto, signee);
    const postedTokenDto   : PostedTokenDto = await this.postedTokenDto (signedToken);
    return postedTokenDto;
  }

  private async usersOr408a (postableTokenDto: PostableTokenDto): Promise <User []> {
    try {return await this.userRepository.find ({where: {mail: postableTokenDto.mail}});}
    catch (error: unknown) {throw new RequestTimeoutException (`${tokenPosting408a} for: ${postableTokenDto.mail}`);}
  }

  private async userOr422a (postableTokenDto: PostableTokenDto, users: User []): Promise <User> {
    if (users.length === 0) throw new UnprocessableEntityException (`${tokenPosting422a} for: ${postableTokenDto.mail}`);
    else return users [0];
  }

  private async wordSatisfiesHashOr422b (postableTokenDto: PostableTokenDto, user: User): Promise <boolean> {
    try {return await this.hashingUtility.satisfiesHash (postableTokenDto.word, user.word);}
    catch (error: unknown) {throw new UnprocessableEntityException (`${tokenPosting422b} for: ${postableTokenDto.mail}`);}
  }

  private async acceptWordsOr400a (postableTokenDto: PostableTokenDto, wordSatisfiesHash: boolean): Promise <void> {
    if (wordSatisfiesHash) return;
    else throw new BadRequestException (`${tokenPosting400a} for: ${postableTokenDto.mail}`);
  }

  private async signable (user: User): Promise <Signable> {
    return {id: user.id, mail: user.mail, admin: false};
  }

  private async signedTokenOr422c (postableTokenDto: PostableTokenDto, signee: Signable): Promise <SignedToken> {
    try {return await this.signingUtility.signedToken (signee);}
    catch (error: unknown) {throw new UnprocessableEntityException (`${tokenPosting422c} for: ${postableTokenDto.mail}`);}
  }

  private async postedTokenDto (signedToken: SignedToken): Promise <PostedTokenDto> {
    return {accessToken: signedToken.accessToken, refreshToken: signedToken.refreshToken};
  }

}
