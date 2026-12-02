
import {Repository} from "typeorm";
import {InjectRepository} from "@nestjs/typeorm";
import {Injectable, RequestTimeoutException, UnprocessableEntityException} from "@nestjs/common";
import {PostableTokenDto} from "../dto/postable-token.dto.js";
import {PostedTokenDto} from "../dto/posted-token.dto.js";
import {User} from "../../user/user.entity.js";

export const tokenPosting408a: string = `the user repository threw when finding`;
export const tokenPosting422a: string = `the user mail was not found`;

@Injectable ()
export class TokenPostingProvider {

  constructor (
    @InjectRepository (User)
    private readonly userRepository: Repository <User>
  ) {}

  public async posting (postableTokenDto: PostableTokenDto): Promise <PostedTokenDto> {
    const users: User [] = await this.usersOr408a (postableTokenDto);
    const user : User    = await this.userOr422a (postableTokenDto, users);
    return {accessToken: ``, refreshToken: ``};
  }

  private async usersOr408a (postableTokenDto: PostableTokenDto): Promise <User []> {
    try {return await this.userRepository.find ({where: {mail: postableTokenDto.mail}});}
    catch (error: unknown) {throw new RequestTimeoutException (`${tokenPosting408a} for: ${postableTokenDto.mail}`);}
  }

  private async userOr422a (postableTokenDto: PostableTokenDto, users: User []): Promise <User> {
    if (users.length === 0) throw new UnprocessableEntityException (`${tokenPosting422a} for: ${postableTokenDto.mail}`);
    else return users [0];
  }

}
