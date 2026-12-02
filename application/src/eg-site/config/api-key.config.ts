
import {ConfigFactoryKeyHost, registerAs} from "@nestjs/config";

type ApiKeyConfig = {
  code: string;
};

function registerableCongfig (): ApiKeyConfig {
  return {
    code: process.env.API_KEY!
  };
}

export const apiKeyConfig:
  (() => ApiKeyConfig) & ConfigFactoryKeyHost <ApiKeyConfig> =
    registerAs (`apiKey`, registerableCongfig);
