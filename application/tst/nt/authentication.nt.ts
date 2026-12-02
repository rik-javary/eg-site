
import {App} from "supertest/types";
import {INestApplication} from "@nestjs/common";
import {ConfigService} from "@nestjs/config";
import {teststrap} from "../xt/test.strap.js";
import {getting} from "../xt/http.method.js";

let server: App;
let nestApplication: INestApplication <App>;
let configService: ConfigService;
let apiKeyCode: string;

beforeAll (async () => {
  nestApplication = await teststrap ();
  server = nestApplication.getHttpServer ();
  configService = nestApplication.get (ConfigService);
  apiKeyCode = configService.get <string> (`apiKey.code`)!;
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

    it (`gets 200 on /anon`,   async () => {return getting (server, anon,   apiKeyCode, null, {}).expect (200);});
    it (`gets 200 on /bearer`, async () => {return getting (server, bearer, apiKeyCode, null, {}).expect (200);});
    it (`gets 200 on /admin`,  async () => {return getting (server, admin,  apiKeyCode, null, {}).expect (200);});
    it (`gets 200 on /no-one`, async () => {return getting (server, noOne,  apiKeyCode, null, {}).expect (200);});
    it (`gets 200 on /signed`, async () => {return getting (server, signed, apiKeyCode, null, {}).expect (200);});

  });

  describe (`as Bearer`, () => {

    it (`gets 200 on /anon`,   async () => {return getting (server, anon,   apiKeyCode, null, {}).expect (200);});
    it (`gets 200 on /bearer`, async () => {return getting (server, bearer, apiKeyCode, null, {}).expect (200);});
    it (`gets 200 on /admin`,  async () => {return getting (server, admin,  apiKeyCode, null, {}).expect (200);});
    it (`gets 200 on /no-one`, async () => {return getting (server, noOne,  apiKeyCode, null, {}).expect (200);});
    it (`gets 200 on /signed`, async () => {return getting (server, signed, apiKeyCode, null, {}).expect (200);});

  });

  describe (`as Admin`, () => {

    it (`gets 200 on /anon`,   async () => {return getting (server, anon,   apiKeyCode, null, {}).expect (200);});
    it (`gets 200 on /bearer`, async () => {return getting (server, bearer, apiKeyCode, null, {}).expect (200);});
    it (`gets 200 on /admin`,  async () => {return getting (server, admin,  apiKeyCode, null, {}).expect (200);});
    it (`gets 200 on /no-one`, async () => {return getting (server, noOne,  apiKeyCode, null, {}).expect (200);});
    it (`gets 200 on /signed`, async () => {return getting (server, signed, apiKeyCode, null, {}).expect (200);});

  });

});
