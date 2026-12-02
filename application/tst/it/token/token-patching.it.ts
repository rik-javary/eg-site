
// ⚠

import {App} from "supertest/types";
import {ConfigService} from "@nestjs/config";
import {INestApplication} from "@nestjs/common";
import {teststrap} from "../../xt/test.strap.js";
import {patching} from "../../xt/http.method.js";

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

const subject: string = `/token`;

describe (`TokenCommand: PATCH ${subject}`, () => {

  it (`returns 404`, async () => {
    return patching (server, subject, apiKeyCode, null, {}).expect (404);
  });

});
