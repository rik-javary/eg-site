
import {App} from "supertest/types";
import {HttpExceptionBody, INestApplication} from "@nestjs/common";
import {ConfigService} from "@nestjs/config";
import {teststrap} from "../xt/test.strap.js";
import {getting} from "../xt/http.method.js";
import {SiteResponse, siteResponse} from "../../src/eg-site/interceptor/response.interceptor.js";
import {authenticator401, authenticator403} from "../../src/eg-site/guard/authenticator.guard.js";
import {xtAdmin, xtAnon, xtBearer, xtSigned} from "../xt/xt.controller.js";
import {error401, error403} from "../xt/http.error.js";

let server: App;
let nestApplication: INestApplication <App>;
let configService: ConfigService;
let apiKeyCode: string;
let bearerToken: string;
let adminToken: string;

beforeAll (async () => {
  nestApplication = await teststrap ();
  server = nestApplication.getHttpServer ();
  configService = nestApplication.get (ConfigService);
  apiKeyCode = configService.get <string> (`apiKey.code`)!;
  bearerToken = (await getting (server, `/xt/token-bearer`, apiKeyCode, null, {})).body.data.accessToken;
  adminToken = (await getting (server, `/xt/token-admin`, apiKeyCode, null, {})).body.data.accessToken;
});

afterAll (async () => {
  await nestApplication.close ();
});

const anon  : string = `/xt/anon`;
const bearer: string = `/xt/bearer`;
const admin : string = `/xt/admin`;
const noOne : string = `/xt/no-one`;
const signed: string = `/xt/signed`;

describe (`Authentication`, () => {

  describe (`as Anon`, () => {

    let expectedAnonAnon  : SiteResponse <string>;
    let expectedAnonBearer: HttpExceptionBody;
    let expectedAnonAdmin : HttpExceptionBody;
    let expectedAnonNoOne : HttpExceptionBody;
    let expectedAnonSigned: SiteResponse <string>;

    beforeAll (() => {
      expectedAnonAnon   = siteResponse <string> (configService, xtAnon);
      expectedAnonBearer = error401 (`${authenticator401}: anon < bearer`);
      expectedAnonAdmin  = error401 (`${authenticator401}: anon < admin`);
      expectedAnonNoOne  = error403 (authenticator403);
      expectedAnonSigned = siteResponse <string> (configService, `${xtSigned}: undefined`);
    });

    it (`gets 200 on /anon`,   async () => {return getting (server, anon,   apiKeyCode, null, {}).expect (200).expect (expectedAnonAnon);});
    it (`gets 401 on /bearer`, async () => {return getting (server, bearer, apiKeyCode, null, {}).expect (401).expect (expectedAnonBearer);});
    it (`gets 401 on /admin`,  async () => {return getting (server, admin,  apiKeyCode, null, {}).expect (401).expect (expectedAnonAdmin);});
    it (`gets 403 on /no-one`, async () => {return getting (server, noOne,  apiKeyCode, null, {}).expect (403).expect (expectedAnonNoOne);});
    it (`gets 200 on /signed`, async () => {return getting (server, signed, apiKeyCode, null, {}).expect (200).expect (expectedAnonSigned);});

  });

  describe (`as Bearer`, () => {

    let expectedBearerAnon  : SiteResponse <string>;
    let expectedBearerBearer: SiteResponse <string>;
    let expectedBearerAdmin : HttpExceptionBody;
    let expectedBearerNoOne   : HttpExceptionBody;
    let expectedBearerSigned: SiteResponse <string>;  // why undefined?

    beforeAll (() => {
      expectedBearerAnon   = siteResponse <string> (configService, xtAnon);
      expectedBearerBearer = siteResponse <string> (configService, xtBearer);
      expectedBearerAdmin  = error401 (`${authenticator401}: bearer < admin`);
      expectedBearerNoOne    = error403 (authenticator403);
      expectedBearerSigned = siteResponse <string> (configService, `${xtSigned}: 0`);
    });

    it (`gets 200 on /anon`,   async () => {return getting (server, anon,   apiKeyCode, bearerToken, {}).expect (200).expect (expectedBearerAnon);});
    it (`gets 200 on /bearer`, async () => {return getting (server, bearer, apiKeyCode, bearerToken, {}).expect (200).expect (expectedBearerBearer);});
    it (`gets 401 on /admin`,  async () => {return getting (server, admin,  apiKeyCode, bearerToken, {}).expect (401).expect (expectedBearerAdmin);});
    it (`gets 403 on /no-one`, async () => {return getting (server, noOne,  apiKeyCode, bearerToken, {}).expect (403).expect (expectedBearerNoOne);});
    it (`gets 200 on /signed`, async () => {return getting (server, signed, apiKeyCode, bearerToken, {}).expect (200).expect (expectedBearerSigned);});

  });

  describe (`as Admin`, () => {

    let expectedAdminAnon  : SiteResponse <string>;
    let expectedAdminBearer: SiteResponse <string>;
    let expectedAdminAdmin : SiteResponse <string>;
    let expectedAdminNoOne   : HttpExceptionBody;
    let expectedAdminSigned: SiteResponse <string>;  // why undefined?

    beforeAll (() => {
      expectedAdminAnon   = siteResponse <string> (configService, xtAnon);
      expectedAdminBearer = siteResponse <string> (configService, xtBearer);
      expectedAdminAdmin  = siteResponse <string> (configService, xtAdmin);
      expectedAdminNoOne    = error403 (authenticator403);
      expectedAdminSigned = siteResponse <string> (configService, `${xtSigned}: 0`);
    });

    it (`gets 200 on /anon`,   async () => {return getting (server, anon,   apiKeyCode, adminToken, {}).expect (200).expect (expectedAdminAnon);});
    it (`gets 200 on /bearer`, async () => {return getting (server, bearer, apiKeyCode, adminToken, {}).expect (200).expect (expectedAdminBearer);});
    it (`gets 200 on /admin`,  async () => {return getting (server, admin,  apiKeyCode, adminToken, {}).expect (200).expect (expectedAdminAdmin);});
    it (`gets 403 on /no-one`, async () => {return getting (server, noOne,  apiKeyCode, adminToken, {}).expect (403).expect (expectedAdminNoOne);});
    it (`gets 200 on /signed`, async () => {return getting (server, signed, apiKeyCode, adminToken, {}).expect (200).expect (expectedAdminSigned);});

  });

});
