
import {Module} from "@nestjs/common";
import {EgSiteModule} from "../../src/eg-site/eg-site.module.js";
import {XtController} from "./xt.controller.js";

@Module ({
  imports: [EgSiteModule],
  controllers: [XtController]
})
export class XtModule {}
