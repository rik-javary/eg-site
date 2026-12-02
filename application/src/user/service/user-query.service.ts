
import {Injectable} from "@nestjs/common";
import {UserGettingProvider} from "../provider/user-getting.provider.js";
import {GettableUserDto} from "../dto/gettable-user.dto.js";
import {GettedUserDto} from "../dto/getted-user.dto.js";

@Injectable ()
export class UserQueryService {

  constructor (private readonly userGettingProvider: UserGettingProvider) {}

  public async getting (gettableUserDto: GettableUserDto): Promise <GettedUserDto> {
    return this.userGettingProvider.getting (gettableUserDto);
  }

}
