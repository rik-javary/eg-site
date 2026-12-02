
import {DynamicModule, Module} from "@nestjs/common";
import {ConfigModule, ConfigModuleOptions} from "@nestjs/config";
import {egSiteValidator} from "./validator/eg-site.validator.js";
import {egSiteConfig} from "./config/eg-site.config.js";
import {apiKeyConfig} from "./config/api-key.config.js";

const nodeEnv: string = process.env.NODE_ENV!;

const configModuleOptions: ConfigModuleOptions = {
  isGlobal: true,
  envFilePath: `etc/env` + (nodeEnv? `.${nodeEnv}`: ``),
  load: [egSiteConfig, apiKeyConfig],
  validationSchema: egSiteValidator
};

const rootConfigModule: DynamicModule = await ConfigModule.forRoot (configModuleOptions);

@Module ({
  imports: [rootConfigModule]
})
export class EgSiteModule {}
