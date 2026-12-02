
import {Injectable} from "@nestjs/common";
import {GettableUserDto} from "../dto/gettable-user.dto.js";
import {GettedUserDto} from "../dto/getted-user.dto.js";

@Injectable ()
export class UserGettingProvider {

  public async getting (gettableUserDto: GettableUserDto): Promise <GettedUserDto> {
    return {id: 1, mail: `me@eg.net`};
  }

}
