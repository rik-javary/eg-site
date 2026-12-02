
import Joi from "joi";

const schemaMap: Joi.SchemaMap = {
  NODE_ENV: Joi.string <string> ().valid (`dvt`, `itn`, `tst`, `pdn`).default (`dvt`),
  API_VERSION: Joi.string <string> ().pattern (/^v2[0-9]{3}$/).required ()
};

export const egSiteValidator: Joi.ObjectSchema <any> = Joi.object (schemaMap);
