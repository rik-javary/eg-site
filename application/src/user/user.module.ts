
import {TypeOrmModule} from "@nestjs/typeorm";
import {DynamicModule, Module} from "@nestjs/common";
import {EgSiteModule} from "../eg-site/eg-site.module.js";
import {UserCommandController} from "./controller/user-command.controller.js";
import {UserQueryController} from "./controller/user-query.controller.js";
import {UserCommandService} from "./service/user-command.service.js";
import {UserQueryService} from "./service/user-query.service.js";
import {UserPostingProvider} from "./provider/user-posting.provider.js";
import {User} from "./user.entity.js";
import {UserGettingProvider} from "./provider/user-getting.provider.js";

const userOrmFeature: DynamicModule = TypeOrmModule.forFeature ([User]);

@Module ({
  controllers: [UserCommandController, UserQueryController],
  providers: [UserCommandService, UserPostingProvider, UserQueryService, UserGettingProvider],
  imports: [userOrmFeature, EgSiteModule],
  exports: [userOrmFeature]
})
export class UserModule {}
