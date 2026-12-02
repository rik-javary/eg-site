
import {DynamicModule, Module} from "@nestjs/common";
import {ConfigModule, ConfigModuleOptions} from "@nestjs/config";
import {egSiteValidator} from "./validator/eg-site.validator.js";
import {egSiteConfig} from "./config/eg-site.config.js";

const nodeEnv: string = egSiteConfig ().environment;

const configModuleOptions: ConfigModuleOptions = {
  isGlobal: true,
  envFilePath: `etc/env` + (nodeEnv? `.${nodeEnv}`: ``),
  load: [egSiteConfig],
  validationSchema: egSiteValidator
};

const rootConfigModule: DynamicModule = await ConfigModule.forRoot (configModuleOptions);

@Module ({
  imports: [rootConfigModule]
})
export class EgSiteModule {}
