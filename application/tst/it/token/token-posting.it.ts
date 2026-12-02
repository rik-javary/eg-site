
import {App} from "supertest/types";
import {ConfigService} from "@nestjs/config";
import {INestApplication} from "@nestjs/common";
import {SiteRequest} from "../../../src/eg-site/interceptor/request.interceptor.js";
import {SiteResponse} from "../../../src/eg-site/interceptor/response.interceptor.js";
import {PostableTokenDto} from "../../../src/token/dto/postable-token.dto.js";
import {PostedTokenDto} from "../../../src/token/dto/posted-token.dto.js";
import {teststrap} from "../../xt/test.strap.js";
import {posting} from "../../xt/http.method.js";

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
const apiVersion: string = `v2609`;

describe (`TokenCommand: POST ${subject}`, () => {

  const postableTokenDto: PostableTokenDto = {};
  const postedTokenDto  : PostedTokenDto   = {};

  it (`returns 201`, async () => {
    const original: SiteRequest <PostableTokenDto> = postableTokenDto;
    const expected: SiteResponse <PostedTokenDto> = {apiVersion, data: postedTokenDto};
    return posting (server, subject, apiKeyCode, null, original).expect (201).expect (expected);
  });

});
