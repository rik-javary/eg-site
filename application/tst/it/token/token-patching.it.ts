
import {App} from "supertest/types";
import {Repository} from "typeorm";
import {ConfigService} from "@nestjs/config";
import {INestApplication} from "@nestjs/common";
import {getRepositoryToken} from "@nestjs/typeorm";
import {SiteRequest} from "../../../src/eg-site/interceptor/request.interceptor.js";
import {SiteResponse} from "../../../src/eg-site/interceptor/response.interceptor.js";
import {PatchableTokenDto} from "../../../src/token/dto/patchable-token.dto.js";
import {PatchedTokenDto} from "../../../src/token/dto/patched-token.dto.js";
import {PostableTokenDto} from "../../../src/token/dto/postable-token.dto.js";
import {PostableUserDto} from "../../../src/user/dto/postable-user.dto.js";
import {User} from "../../../src/user/user.entity.js";
import {dropDatabase, truncateWithFreshIdentity} from "../../xt/dbms.strap.js";
import {teststrap} from "../../xt/test.strap.js";
import {patching, posting} from "../../xt/http.method.js";
import {PostedTokenDto} from "../../../src/token/dto/posted-token.dto.js";
import {PostedUserDto} from "../../../src/user/dto/posted-user.dto.js";

let server: App;
let nestApplication: INestApplication <App>;
let configService: ConfigService;
let userRepository: Repository <User>;
let apiKeyCode: string;

beforeAll (async () => {
  nestApplication = await teststrap ();
  server = nestApplication.getHttpServer ();
  configService = nestApplication.get (ConfigService);
  userRepository = nestApplication.get (getRepositoryToken (User));
  apiKeyCode = configService.get <string> (`apiKey.code`)!;
});

afterAll (async () => {
  await nestApplication.close ();
  await dropDatabase (configService);
});

const userEP: string = `/user`;
const subject: string = `/token`;
const apiVersion: string = `v2609`;
const mail: string = `me@eg.net`;
const word: string = `P6d.`;

async function postedUserDtoFrom (postableUserDto: PostableUserDto): Promise <PostedUserDto> {
  return (await posting (server, userEP, apiKeyCode, null, postableUserDto).expect (201)).body.data;
}

async function postedTokenDtoFrom (postableTokenDto: PostableTokenDto): Promise <PostedTokenDto> {
  return (await posting (server, subject, apiKeyCode, null, postableTokenDto).expect (201)).body.data;
}

describe (`TokenCommand: PATCH ${subject}`, () => {

  const postableUserDto  : PostableUserDto   = {mail, word, conf: word};
  const postableTokenDto : PostableTokenDto  = {mail, word};
  const patchableTokenDto: PatchableTokenDto = {};
  const patchedTokenDto  : PatchedTokenDto   = {};

  afterEach (async () => {
    await truncateWithFreshIdentity (userRepository);
  });

  it (`returns 200`, async () => {
    await postedUserDtoFrom (postableUserDto);
    const postedTokenDto: PostedTokenDto = await postedTokenDtoFrom (postableTokenDto);
    const original: SiteRequest <PatchableTokenDto> = patchableTokenDto;
    const expected: SiteResponse <PatchedTokenDto> = {apiVersion, data: patchedTokenDto};
    return patching (server, subject, apiKeyCode, postedTokenDto.accessToken, original).expect (200).expect (expected);
  });

});
