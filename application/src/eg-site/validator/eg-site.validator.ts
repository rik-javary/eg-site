
import Joi from "joi";

const schemaMap: Joi.SchemaMap = {
  NODE_ENV: Joi.string <string> ().valid (`dvt`, `itn`, `tst`, `pdn`).default (`dvt`),
  API_VERSION: Joi.string <string> ().pattern (/^v2[0-9]{3}$/).required (),
  API_KEY: Joi.string <string> ().required (),
  DBMS_HOST: Joi.string ().default (`localhost`),
  DBMS_PORT: Joi.number ().port ().default (5432),
  DBMS_BASE: Joi.string ().required (),
  DBMS_USER: Joi.string ().required (),
  DBMS_WORD: Joi.string ().required ()
};

export const egSiteValidator: Joi.ObjectSchema <any> = Joi.object (schemaMap);
