
import {Repository} from "typeorm";
import {InjectRepository} from "@nestjs/typeorm";
import {Injectable, PreconditionFailedException, RequestTimeoutException} from "@nestjs/common";
import {PostableUserDto} from "../dto/postable-user.dto.js";
import {PostedUserDto} from "../dto/posted-user.dto.js";
import {User} from "../user.entity.js";

export const userPosting412a: string = `the password and its confirmation do not match`;
export const userPosting408a: string = `the user repository threw when finding`;

@Injectable ()
export class UserPostingProvider {

  constructor (
    @InjectRepository (User)
    private readonly userRepository: Repository <User>
  ) {}

  public async posting (postableUserDto: PostableUserDto): Promise <PostedUserDto> {
    await this.confirmWordConfEqualityOr412a (postableUserDto);
    const existingUsers: User [] = await this.existingUsersOr408a (postableUserDto);
    return {id: 1, mail: postableUserDto.mail};
  }

  private async confirmWordConfEqualityOr412a (postableUserDto: PostableUserDto): Promise <void> {
    if (postableUserDto.word === postableUserDto.conf) return;
    else throw new PreconditionFailedException (`${userPosting412a} for: ${postableUserDto.mail}`);
  }

  private async existingUsersOr408a (postableUserDto: PostableUserDto): Promise <User []> {
    try {return await this.userRepository.find ({where: {mail: postableUserDto.mail}});}
    catch (error: unknown) {throw new RequestTimeoutException (`${userPosting408a} for: ${postableUserDto.mail}`);}
  }

}
