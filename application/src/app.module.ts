
import {Module} from "@nestjs/common";
import {EgSiteModule} from "./eg-site/eg-site.module.js";
import {AppController} from "./app.controller.js";
import {AppService} from "./app.service.js";

@Module ({
  controllers: [AppController],
  providers: [AppService],
  imports: [EgSiteModule]
})
export class AppModule {}
