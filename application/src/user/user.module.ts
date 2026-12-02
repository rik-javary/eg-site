
import {Module} from "@nestjs/common";
import {UserCommandController} from "./controller/user-command.controller.js";

@Module ({
  controllers: [UserCommandController]
})
export class UserModule {}
