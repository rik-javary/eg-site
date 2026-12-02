
// ⚠

import {App} from "supertest/types";
import {ConfigService} from "@nestjs/config";
import {INestApplication} from "@nestjs/common";
import {teststrap} from "../../xt/test.strap.js";
import {getting} from "../../xt/http.method.js";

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

const subject: string = `/user`;

describe (`UserQuery: GET ${subject}`, () => {

  it (`returns 404`, async () => {
    return getting (server, subject, null, null, {}).expect (404);
  });

});
