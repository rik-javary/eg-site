
import {ConfigFactoryKeyHost, registerAs} from "@nestjs/config";

type SigningConfig = {
  secret: string,
  audience: string,
  issuer: string,
  accessTtl: number,
  refreshTtl: number
};

function registerableCongfig (): SigningConfig {
  return {
    secret: process.env.JWT_SECRET!,
    audience: process.env.JWT_AUDIENCE!,
    issuer: process.env.JWT_ISSUER!,
    accessTtl: parseInt (process.env.JWT_ACCESS_TTL?? `3_600`, 10),
    refreshTtl: parseInt (process.env.JWT_REFRESH_TTL?? `86_400`, 10)
  };
};

export const signingConfig:
  (() => SigningConfig) & ConfigFactoryKeyHost <SigningConfig> =
    registerAs (`signing`, registerableCongfig);
