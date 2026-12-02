
import {JwtModule} from "@nestjs/jwt";
import {DynamicModule, Module} from "@nestjs/common";
import {ConfigModule, ConfigModuleOptions, ConfigService} from "@nestjs/config";
import {TypeOrmModule, TypeOrmModuleAsyncOptions} from "@nestjs/typeorm";
import {HashingUtility} from "./utility/hashing.utility.js";
import {SigningUtility} from "./utility/signing.utility.js";
import {egSiteValidator} from "./validator/eg-site.validator.js";
import {egSiteConfig} from "./config/eg-site.config.js";
import {apiKeyConfig} from "./config/api-key.config.js";
import {dbmsConfig} from "./config/dbms.config.js";
import {signingConfig} from "./config/signing.config.js";

const nodeEnv: string = process.env.NODE_ENV!;

const configModuleOptions: ConfigModuleOptions = {
  isGlobal: true,
  envFilePath: `etc/env` + (nodeEnv? `.${nodeEnv}`: ``),
  load: [egSiteConfig, apiKeyConfig, dbmsConfig, signingConfig],
  validationSchema: egSiteValidator
};

const typeOrmModuleAsyncOptions: TypeOrmModuleAsyncOptions = {
  imports: [ConfigModule],
  inject: [ConfigService],
  useFactory: (configService: ConfigService) => ({
    type: `postgres`,
    host: configService.get <string> (`dbms.host`),
    port: configService.get <number> (`dbms.port`),
    username: configService.get <string> (`dbms.user`),
    password: configService.get <string> (`dbms.word`),
    database: configService.get <string> (`dbms.base`),
    autoLoadEntities: true,
    synchronize: true
  })
};

const rootConfigModule      : DynamicModule = await ConfigModule.forRoot (configModuleOptions);
const rootAsyncTypeOrmModule: DynamicModule = TypeOrmModule.forRootAsync (typeOrmModuleAsyncOptions);
const asyncSigningModule    : DynamicModule = JwtModule.registerAsync (signingConfig.asProvider ());

@Module ({
  imports: [
    rootConfigModule,
    rootAsyncTypeOrmModule,
    asyncSigningModule
  ],
  exports: [HashingUtility, SigningUtility],
  providers: [HashingUtility, SigningUtility]
})
export class EgSiteModule {}
