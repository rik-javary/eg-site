
import {Module} from "@nestjs/common";
import {UserModule} from "../user/user.module.js";
import {TokenCommandController} from "./controller/token-command.controller.js";
import {TokenCommandService} from "./service/token-command.service.js";
import {TokenPostingProvider} from "./provider/token-posting.provider.js";

@Module ({
  controllers: [TokenCommandController],
  providers: [TokenCommandService, TokenPostingProvider],
  imports: [UserModule]
})
export class TokenModule {}
