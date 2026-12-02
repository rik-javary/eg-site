
import {App} from "supertest/types.js";
import {HttpExceptionBody, INestApplication} from "@nestjs/common";
import {ConfigService} from "@nestjs/config";
import {siteResponse, SiteResponse} from "../../src/eg-site/interceptor/response.interceptor.js";
import {apiKey401a, apiKey401b, apiKey401c} from "../../src/eg-site/guard/api-key.guard.js";
import {teststrap} from "../xt/test.strap.js";
import {getting} from "../xt/http.method.js";
import {error401} from "../xt/http.error.js";

let server: App;
let nestApplication: INestApplication <App>;
let configService: ConfigService;
let apiKeyCode: string;

beforeEach (async () => {
  nestApplication = await teststrap ();
  server = nestApplication.getHttpServer ();
  configService = nestApplication.get (ConfigService);
  apiKeyCode = configService.get <string> (`apiKey.code`)!;
});

afterEach (async () => {
  await nestApplication.close ();
});

const subject: string = `/`;

describe (`App: GET ${subject}`, () => {

  it (`returns 200`, () => {
    const expected: SiteResponse <string> = siteResponse <string> (configService, `Hello, World!`);
    return getting (server, subject, apiKeyCode, null, {}).expect (200).expect (expected);
  });

  it (`returns 401 when ${apiKey401a}`, () => {
    const expected: HttpExceptionBody = error401 (apiKey401a);
    return getting (server, subject, null, null, {}).expect (401).expect (expected);
  });

  it (`returns 401 when ${apiKey401b}`, () => {
    const expected: HttpExceptionBody = error401 (`${apiKey401b}: ${apiKeyCode}, ${apiKeyCode}`);
    return getting (server, subject, `${apiKeyCode}, ${apiKeyCode}`, null, {}).expect (401).expect (expected);
  });

  it (`returns 401 when ${apiKey401c}`, () => {
    const expected: HttpExceptionBody = error401 (`${apiKey401c}: ${apiKeyCode} !== 0`);
    return getting (server, subject, `0`, null, {}).expect (401).expect (expected);
  });

});
