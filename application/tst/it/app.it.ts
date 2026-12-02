
import {App} from "supertest/types.js";
import {INestApplication} from "@nestjs/common";
import {ConfigService} from "@nestjs/config";
import {siteResponse, SiteResponse} from "../../src/eg-site/interceptor/response.interceptor.js";
import {teststrap} from "../xt/test.strap.js";
import {getting} from "../xt/http.method.js";

let server: App;
let nestApplication: INestApplication <App>;
let configService: ConfigService;

beforeEach (async () => {
  nestApplication = await teststrap ();
  server = nestApplication.getHttpServer ();
  configService = nestApplication.get (ConfigService);
});

afterEach (async () => {
  await nestApplication.close ();
});

const subject: string = `/`;

describe (`App: GET ${subject}`, () => {

  it (`returns 200`, () => {
    const expected: SiteResponse <string> = siteResponse <string> (configService, `Hello, World!`);
    return getting (server, subject, null, null, {}).expect (200).expect (expected);
  });

});
