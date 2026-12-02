
import {TypeOrmModule} from "@nestjs/typeorm";
import {DynamicModule, Module} from "@nestjs/common";
import {EgSiteModule} from "../eg-site/eg-site.module.js";
import {UserCommandController} from "./controller/user-command.controller.js";
import {UserCommandService} from "./service/user-command.service.js";
import {UserPostingProvider} from "./provider/user-posting.provider.js";
import {User} from "./user.entity.js";

const userOrmFeature: DynamicModule = TypeOrmModule.forFeature ([User]);

@Module ({
  controllers: [UserCommandController],
  providers: [UserCommandService, UserPostingProvider],
  imports: [userOrmFeature, EgSiteModule],
  exports: [userOrmFeature]
})
export class UserModule {}
