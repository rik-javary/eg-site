
import {Repository} from "typeorm";
import {InjectRepository} from "@nestjs/typeorm";
import {Injectable, RequestTimeoutException} from "@nestjs/common";
import {GettableUserDto} from "../dto/gettable-user.dto.js";
import {GettedUserDto} from "../dto/getted-user.dto.js";
import {User} from "../user.entity.js";

export const userGetting408a: string = `the user repository threw when finding`;

@Injectable ()
export class UserGettingProvider {

  constructor (
    @InjectRepository (User)
    private readonly userRepository: Repository <User>
  ) {}

  public async getting (gettableUserDto: GettableUserDto): Promise <GettedUserDto> {
    const users: User [] = await this.usersOr408a (gettableUserDto);
    return {id: 1, mail: `me@eg.net`};
  }

  private async usersOr408a (gettableUserDto: GettableUserDto): Promise <User []> {
    try {return await this.userRepository.find ({where: {id: gettableUserDto.sub}});}
    catch (error: unknown) {throw new RequestTimeoutException (`${userGetting408a} for: ${gettableUserDto.sub}`);}
  }

}
