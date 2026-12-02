
import {Body, Controller, Post} from "@nestjs/common";
import {Authenticator} from "../../eg-site/decorator/authenticator.decorator.js";
import {Authenticatee} from "../../eg-site/enum/authenticatee.enum.js";
import {TokenCommandService} from "../service/token-command.service.js";
import {PostableTokenDto} from "../dto/postable-token.dto.js";
import {PostedTokenDto} from "../dto/posted-token.dto.js";

@Controller (`/token`)
export class TokenCommandController {

  constructor (private readonly tokenCommandService: TokenCommandService) {}

  @Post ()
  @Authenticator (Authenticatee.anon)
  public async posting (@Body () postableTokenDto: PostableTokenDto): Promise <PostedTokenDto> {
    return await this.tokenCommandService.posting (postableTokenDto);
  }

}
