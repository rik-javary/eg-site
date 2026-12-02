
import Joi from "joi";

const schemaMap: Joi.SchemaMap = {
  NODE_ENV: Joi.string <string> ().valid (`dvt`, `itn`, `tst`, `pdn`).default (`dvt`),
  API_VERSION: Joi.string <string> ().pattern (/^v2[0-9]{3}$/).required (),
  API_KEY: Joi.string <string> ().required (),
  DBMS_HOST: Joi.string ().default (`localhost`),
  DBMS_PORT: Joi.number ().port ().default (5432),
  DBMS_BASE: Joi.string ().required (),
  DBMS_USER: Joi.string ().required (),
  DBMS_WORD: Joi.string ().required (),
  JWT_SECRET: Joi.string ().required (),
  JWT_AUDIENCE: Joi.string ().required (),
  JWT_ISSUER: Joi.string ().required (),
  JWT_ACCESS_TTL: Joi.number ().default (3_600),
  JWT_REFRESH_TTL: Joi.number ().default (86_400)
};

export const egSiteValidator: Joi.ObjectSchema <any> = Joi.object (schemaMap);
