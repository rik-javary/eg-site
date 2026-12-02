
import {Module} from "@nestjs/common";
import {UserCommandController} from "./controller/user-command.controller.js";
import {UserCommandService} from "./service/user-command.service.js";
import {UserPostingProvider} from "./provider/user-posting.provider.js";

@Module ({
  controllers: [UserCommandController],
  providers: [UserCommandService, UserPostingProvider]
})
export class UserModule {}
