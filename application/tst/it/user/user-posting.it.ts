
import {App} from "supertest/types";
import {ConfigService} from "@nestjs/config";
import {INestApplication} from "@nestjs/common";
import {SiteRequest} from "../../../src/eg-site/interceptor/request.interceptor.js";
import {SiteResponse} from "../../../src/eg-site/interceptor/response.interceptor.js";
import {PostableUserDto} from "../../../src/user/dto/postable-user.dto.js";
import {PostedUserDto} from "../../../src/user/dto/posted-user.dto.js";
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

const subject: string = `/user`;
const apiVersion: string = `v2609`;

describe (`UserCommand: POST ${subject}`, () => {

  const postableUserDto: PostableUserDto = {};
  const postedUserDto  : PostedUserDto   = {};

  it (`returns 201`, async () => {
    const original: SiteRequest <PostableUserDto> = postableUserDto;
    const expected: SiteResponse <PostedUserDto> = {apiVersion, data: postedUserDto};
    return posting (server, subject, apiKeyCode, null, original).expect (201).expect (expected);
  });

});
