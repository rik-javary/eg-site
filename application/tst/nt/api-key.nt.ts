
import request from "supertest";
import {App} from "supertest/types.js";
import {INestApplication} from "@nestjs/common";
import {teststrap} from "../xt/test.strap.js";
import {ConfigService} from "@nestjs/config";

let server: App;
let nestApplication: INestApplication <App>;
let configService: ConfigService;
let subject: string;

beforeEach (async () => {
  nestApplication = await teststrap ();
  server = nestApplication.getHttpServer ();
  configService = nestApplication.get (ConfigService);
  subject = configService.get <string> (`apiKey.code`)!;
});

afterEach (async () => {
  await nestApplication.close ();
});

describe (`API Key Test`, () => {

  it (`finds the API key configuration`, () => {
    const expected: number = 64
    const actual  : number = subject.length;
    expect (actual).toBe (expected);
  });

});
