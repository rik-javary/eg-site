
import {ConfigFactoryKeyHost, registerAs} from "@nestjs/config";

type EgSiteConfig = {
  environment: string;
  apiVersion : string;
};

function registerableCongfig (): EgSiteConfig {
  return {
    environment: process.env.NODE_ENV!,
    apiVersion : process.env.API_VERSION!
  };
}

export const egSiteConfig:
  (() => EgSiteConfig) & ConfigFactoryKeyHost <EgSiteConfig> =
    registerAs (`egSite`, registerableCongfig);
