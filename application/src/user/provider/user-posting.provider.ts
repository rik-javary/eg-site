
import {Repository} from "typeorm";
import {InjectRepository} from "@nestjs/typeorm";
import {Injectable, PreconditionFailedException, RequestTimeoutException, UnprocessableEntityException} from "@nestjs/common";
import {HashingUtility} from "../../eg-site/utility/hashing.utility.js";
import {PostableUserDto} from "../dto/postable-user.dto.js";
import {PostedUserDto} from "../dto/posted-user.dto.js";
import {User} from "../user.entity.js";

export const userPosting412a: string = `the password and its confirmation do not match`;
export const userPosting408a: string = `the user repository threw when finding`;
export const userPosting422a: string = `the user mail already exists`;
export const userPosting422b: string = `the hashing utility threw when hashing`;
export const userPosting408b: string = `the user repository threw when saving`;

@Injectable ()
export class UserPostingProvider {

  constructor (
    @InjectRepository (User)
    private readonly userRepository: Repository <User>,
    private readonly hashingUtility: HashingUtility
  ) {}

  public async posting (postableUserDto: PostableUserDto): Promise <PostedUserDto> {
    await this.confirmWordConfEqualityOr412a (postableUserDto);
    const existingUsers: User []       = await this.existingUsersOr408a (postableUserDto);
    await this.confirmUserNonexistenceOr422a (postableUserDto, existingUsers);
    const hashedWord   : string        = await this.hashedWordOr422b (postableUserDto);
    const createdUser  : User          = await this.createdUser (postableUserDto, hashedWord);
    const savedUser    : User          = await this.savedUserOr408b (createdUser);
    const postedUserDto: PostedUserDto = await this.postedUserDto (savedUser);
    return postedUserDto;
  }

  private async confirmWordConfEqualityOr412a (postableUserDto: PostableUserDto): Promise <void> {
    if (postableUserDto.word === postableUserDto.conf) return;
    else throw new PreconditionFailedException (`${userPosting412a} for: ${postableUserDto.mail}`);
  }

  private async existingUsersOr408a (postableUserDto: PostableUserDto): Promise <User []> {
    try {return await this.userRepository.find ({where: {mail: postableUserDto.mail}});}
    catch (error: unknown) {throw new RequestTimeoutException (`${userPosting408a} for: ${postableUserDto.mail}`);}
  }

  private async confirmUserNonexistenceOr422a (postableUserDto: PostableUserDto, existingUsers: User []): Promise <void> {
    if (existingUsers.length === 0) return;
    else throw new UnprocessableEntityException (`${userPosting422a} for: ${postableUserDto.mail}`);
  }

  private async hashedWordOr422b (postableUserDto: PostableUserDto): Promise <string> {
    try {return await this.hashingUtility.hashedPassword (postableUserDto.word);}
    catch (error: unknown) {throw new UnprocessableEntityException (`${userPosting422b} for: ${postableUserDto.mail}`);}
  }

  private async createdUser (postableUserDto: PostableUserDto, hashedWord: string): Promise <User> {
    return this.userRepository.create ({mail: postableUserDto.mail, word: hashedWord});
  }

  private async savedUserOr408b (createdUser: User): Promise <User> {
    try {return await this.userRepository.save (createdUser);}
    catch (error: unknown) {throw new RequestTimeoutException (`${userPosting408b} for: ${createdUser.mail}`);}
  }

  private async postedUserDto (savedUser: User): Promise <PostedUserDto> {
    return {id: savedUser.id, mail: savedUser.mail};
  }

}
