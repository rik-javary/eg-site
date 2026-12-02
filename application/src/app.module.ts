
import {Module} from "@nestjs/common";
import {EgSiteModule} from "./eg-site/eg-site.module.js";
import {AppController} from "./app.controller.js";
import {AppService} from "./app.service.js";
import {UserModule} from "./user/user.module.js";

@Module ({
  controllers: [AppController],
  providers: [AppService],
  imports: [EgSiteModule, UserModule]
})
export class AppModule {}
