
import {Body, Controller, Patch, Post} from "@nestjs/common";
import {Authenticator} from "../../eg-site/decorator/authenticator.decorator.js";
import {Authenticatee} from "../../eg-site/enum/authenticatee.enum.js";
import {TokenCommandService} from "../service/token-command.service.js";
import {PatchableTokenDto} from "../dto/patchable-token.dto.js";
import {PatchedTokenDto} from "../dto/patched-token.dto.js";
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

  @Patch ()
  @Authenticator (Authenticatee.bearer)
  public async patching (@Body () patchableTokenDto: PatchableTokenDto): Promise <PatchedTokenDto> {
    return await this.tokenCommandService.patching (patchableTokenDto);
  }

}
