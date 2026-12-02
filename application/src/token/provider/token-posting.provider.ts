
import {Repository} from "typeorm";
import {InjectRepository} from "@nestjs/typeorm";
import {Injectable, RequestTimeoutException} from "@nestjs/common";
import {PostableTokenDto} from "../dto/postable-token.dto.js";
import {PostedTokenDto} from "../dto/posted-token.dto.js";
import {User} from "../../user/user.entity.js";

export const tokenPosting408a: string = `the user repository threw when finding`;

@Injectable ()
export class TokenPostingProvider {

  constructor (
    @InjectRepository (User)
    private readonly userRepository: Repository <User>
  ) {}

  public async posting (postableTokenDto: PostableTokenDto): Promise <PostedTokenDto> {
    const users: User [] = await this.usersOr408a (postableTokenDto);
    return {accessToken: ``, refreshToken: ``};
  }

  private async usersOr408a (postableTokenDto: PostableTokenDto): Promise <User []> {
    try {return await this.userRepository.find ({where: {mail: postableTokenDto.mail}});}
    catch (error: unknown) {throw new RequestTimeoutException (`${tokenPosting408a} for: ${postableTokenDto.mail}`);}
  }

}
