
import {App} from "supertest/types";
import {Response} from "supertest";
import {Repository} from "typeorm";
import {ConfigService} from "@nestjs/config";
import {HttpExceptionBody, INestApplication} from "@nestjs/common";
import {getRepositoryToken} from "@nestjs/typeorm";
import {SiteRequest} from "../../../src/eg-site/interceptor/request.interceptor.js";
import {SiteResponse} from "../../../src/eg-site/interceptor/response.interceptor.js";
import {PatchableTokenDto} from "../../../src/token/dto/patchable-token.dto.js";
import {PatchedTokenDto} from "../../../src/token/dto/patched-token.dto.js";
import {PostableTokenDto} from "../../../src/token/dto/postable-token.dto.js";
import {PostableUserDto} from "../../../src/user/dto/postable-user.dto.js";
import {PostedTokenDto} from "../../../src/token/dto/posted-token.dto.js";
import {PostedUserDto} from "../../../src/user/dto/posted-user.dto.js";
import {User} from "../../../src/user/user.entity.js";
import {dropDatabase, truncateWithFreshIdentity} from "../../xt/dbms.strap.js";
import {teststrap} from "../../xt/test.strap.js";
import {patching, posting} from "../../xt/http.method.js";
import {tokenPatching408a, tokenPatching422a, tokenPatching422b, tokenPatching422c} from "../../../src/token/provider/token-patching.provider.js";
import {error408, error422} from "../../xt/http.error.js";
import {SigningUtility} from "../../../src/eg-site/utility/signing.utility.js";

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
const userId: number = 1;
const mail: string = `me@eg.net`;
const word: string = `P6d.`;
const invalidRefreshToken: string = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsInR5cCI6MCwibWFpbCI6Im1lQG15Lm5ldCIsImFkbWluIjpmYWxzZSwiaWF0IjoxNzk1MjE4NDIwLCJleHAiOjE3OTUyMjIwMjAsImF1ZCI6ImxvY2FsaG9zdDozMDAwIiwiaXNzIjoibG9jYWxob3N0OjMwMDAifQ.w_042Xyyu6hnGyGHCLfE2NbIQg6PRhcQIAPRWvw873x`;
const chars: string = `[A-Za-z0-9_-]+`;
const jwt: string = `^${chars}\.${chars}\.${chars}$`;

async function postedUserDtoFrom (postableUserDto: PostableUserDto): Promise <PostedUserDto> {
  return (await posting (server, userEP, apiKeyCode, null, postableUserDto).expect (201)).body.data;
}

async function postedTokenDtoFrom (postableTokenDto: PostableTokenDto): Promise <PostedTokenDto> {
  return (await posting (server, subject, apiKeyCode, null, postableTokenDto).expect (201)).body.data;
}

describe (`TokenCommand: PATCH ${subject}`, () => {

  const postableUserDto : PostableUserDto  = {mail, word, conf: word};
  const postableTokenDto: PostableTokenDto = {mail, word};

  let postedTokenDto   : PostedTokenDto;
  let patchableTokenDto: PatchableTokenDto;
  let patchedTokenDto  : PatchedTokenDto;

  beforeEach (async () => {
    await postedUserDtoFrom (postableUserDto);
    postedTokenDto    = await postedTokenDtoFrom (postableTokenDto);
    patchableTokenDto = {refreshToken: postedTokenDto.refreshToken};
    patchedTokenDto   = {accessToken: jwt, refreshToken: jwt};
  });

  afterEach (async () => {
    await truncateWithFreshIdentity (userRepository);
  });

  it (`returns 200`, async () => {
    const original: SiteRequest <PatchableTokenDto> = patchableTokenDto;
    const expected: SiteResponse <PatchedTokenDto> = {apiVersion, data: patchedTokenDto};
    const patchingResponse: Response = await patching (server, subject, apiKeyCode, postedTokenDto.accessToken, original).expect (200);
    const actual: SiteResponse <PatchedTokenDto> = patchingResponse.body;
    expect (actual.apiVersion).toBe (apiVersion);
    expect (actual.data.accessToken).toMatch (new RegExp (expected.data.accessToken));
    expect (actual.data.refreshToken).toMatch (new RegExp (expected.data.refreshToken));
  });

  it (`returns 422 when ${tokenPatching422a}`, async () => {
    const original: SiteRequest <PatchableTokenDto> = {refreshToken: invalidRefreshToken};
    const expected: HttpExceptionBody = error422 (`${tokenPatching422a} for: ${invalidRefreshToken}`);
    return patching (server, subject, apiKeyCode, postedTokenDto.accessToken, original).expect (422).expect (expected);
  });

  it (`returns 408 when ${tokenPatching408a}`, async () => {
    const original: SiteRequest <PatchableTokenDto> = patchableTokenDto;
    const expected: HttpExceptionBody = error408 (`${tokenPatching408a} for: ${userId}`);
    vi.spyOn (userRepository, `find`).mockRejectedValueOnce (new Error ());
    return patching (server, subject, apiKeyCode, postedTokenDto.accessToken, original).expect (408).expect (expected);
  });

  it (`returns 422 when ${tokenPatching422b}`, async () => {
    const original: SiteRequest <PatchableTokenDto> = patchableTokenDto;
    const expected: HttpExceptionBody = error422 (`${tokenPatching422b} for: ${userId}`);
    await userRepository.delete ({mail});
    return patching (server, subject, apiKeyCode, postedTokenDto.accessToken, original).expect (422).expect (expected);
  });

  it (`returns 422 when ${tokenPatching422c}`, async () => {
    const original: SiteRequest <PatchableTokenDto> = patchableTokenDto;
    const expected: HttpExceptionBody = error422 (`${tokenPatching422c} for: ${userId}`);
    const signingUtility: SigningUtility = nestApplication.get (SigningUtility);
    vi.spyOn (signingUtility, `signedToken`).mockRejectedValueOnce (new Error ());
    return patching (server, subject, apiKeyCode, postedTokenDto.accessToken, original).expect (422).expect (expected);
  });

});
