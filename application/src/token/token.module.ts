
import {Module} from "@nestjs/common";
import {TokenCommandController} from "./controller/token-command.controller.js";

@Module ({
  controllers: [TokenCommandController]
})
export class TokenModule {}
