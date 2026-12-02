
import {Repository} from "typeorm";
import {InjectRepository} from "@nestjs/typeorm";
import {Injectable, RequestTimeoutException, UnprocessableEntityException} from "@nestjs/common";
import {GettableUserDto} from "../dto/gettable-user.dto.js";
import {GettedUserDto} from "../dto/getted-user.dto.js";
import {User} from "../user.entity.js";

export const userGetting408a: string = `the user repository threw when finding`;
export const userGetting422a: string = `the user sub was not found`;

@Injectable ()
export class UserGettingProvider {

  constructor (
    @InjectRepository (User)
    private readonly userRepository: Repository <User>
  ) {}

  public async getting (gettableUserDto: GettableUserDto): Promise <GettedUserDto> {
    const users        : User []       = await this.usersOr408a (gettableUserDto);
    const user         : User          = await this.userOr422a (gettableUserDto, users);
    const gettedUserDto: GettedUserDto = await this.gettedUserDto (user);
    return gettedUserDto;
  }

  private async usersOr408a (gettableUserDto: GettableUserDto): Promise <User []> {
    try {return await this.userRepository.find ({where: {id: gettableUserDto.sub}});}
    catch (error: unknown) {throw new RequestTimeoutException (`${userGetting408a} for: ${gettableUserDto.sub}`);}
  }

  private async userOr422a (gettableUserDto: GettableUserDto, users: User []): Promise <User> {
    if (users.length === 0) throw new UnprocessableEntityException (`${userGetting422a} for: ${gettableUserDto.sub}`);
    else return users [0];
  }

  private async gettedUserDto (user: User): Promise <GettedUserDto> {
    return {id: user.id, mail: user.mail};
  }

}
