
import {Module} from "@nestjs/common";
import {TokenCommandController} from "./controller/token-command.controller.js";
import {TokenCommandService} from "./service/token-command.service.js";

@Module ({
  controllers: [TokenCommandController],
  providers: [TokenCommandService]
})
export class TokenModule {}
