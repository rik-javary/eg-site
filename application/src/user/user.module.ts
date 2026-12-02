
import {Module} from "@nestjs/common";
import {UserCommandController} from "./controller/user-command.controller.js";
import {UserCommandService} from "./service/user-command.service.js";

@Module ({
  controllers: [UserCommandController],
  providers: [UserCommandService]
})
export class UserModule {}
