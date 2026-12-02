
import {ConfigFactoryKeyHost, registerAs} from "@nestjs/config";

type DbmsConfig = {
  host: string;
  port: number;
  base: string;
  user: string;
  word: string;
  synchronize: boolean;
  autoLoadEntities: boolean;
};

function registerableCongfig (): DbmsConfig {
  return {
    host: process.env.DBMS_HOST!,
    port: parseInt (process.env.DBMS_PORT!),
    base: process.env.DBMS_BASE!,
    user: process.env.DBMS_USER!,
    word: process.env.DBMS_WORD!,
    synchronize: process.env.DBMS_SYNCHRONISED === `true`? true: false,
    autoLoadEntities: process.env.DBMS_ENTITIES_LOADED === `true`? true: false
  };
};

export const dbmsConfig:
  (() => DbmsConfig) & ConfigFactoryKeyHost <DbmsConfig> =
    registerAs (`dbms`, registerableCongfig);
