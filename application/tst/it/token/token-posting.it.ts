
import {App} from "supertest/types";
import {Response} from "supertest";
import {Repository} from "typeorm";
import {ConfigService} from "@nestjs/config";
import {HttpExceptionBody, INestApplication} from "@nestjs/common";
import {getRepositoryToken} from "@nestjs/typeorm";
import {SigningUtility} from "../../../src/eg-site/utility/signing.utility.js";
import {HashingUtility} from "../../../src/eg-site/utility/hashing.utility.js";
import {SiteRequest} from "../../../src/eg-site/interceptor/request.interceptor.js";
import {SiteResponse} from "../../../src/eg-site/interceptor/response.interceptor.js";
import {PostableTokenDto} from "../../../src/token/dto/postable-token.dto.js";
import {PostedTokenDto} from "../../../src/token/dto/posted-token.dto.js";
import {PostableUserDto} from "../../../src/user/dto/postable-user.dto.js";
import {PostedUserDto} from "../../../src/user/dto/posted-user.dto.js";
import {User} from "../../../src/user/user.entity.js";
import {dropDatabase, truncateWithFreshIdentity} from "../../xt/dbms.strap.js";
import {teststrap} from "../../xt/test.strap.js";
import {posting} from "../../xt/http.method.js";
import {error400, error408, error422} from "../../xt/http.error.js";
import {tokenPosting400a, tokenPosting408a, tokenPosting422a, tokenPosting422b, tokenPosting422c} from "../../../src/token/provider/token-posting.provider.js";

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
const mails: string [] = [`me@eg.net`, `thou@thy.net`];
const words: string [] = [`P6d.`, `P6d!`, `P6d?`];
const chars: string = `[A-Za-z0-9_-]+`;
const jwt: string = `^${chars}\.${chars}\.${chars}$`;

async function postedUserDtoFrom (postableUserDto: PostableUserDto): Promise <PostedUserDto> {
  return (await posting (server, userEP, apiKeyCode, null, postableUserDto).expect (201)).body.data;
}

describe (`TokenCommand: POST ${subject}`, () => {

  const postableUserDto : PostableUserDto  = {mail: mails [0], word: words [0], conf: words [0]};
  const postableTokenDto: PostableTokenDto = {mail: mails [0], word: words [0]};
  const postedTokenDto  : PostedTokenDto   = {accessToken: jwt, refreshToken: jwt};

  afterEach (async () => {
    await truncateWithFreshIdentity (userRepository);
  });

  it (`returns 201`, async () => {
    const original: SiteRequest <PostableTokenDto> = postableTokenDto;
    const expected: SiteResponse <PostedTokenDto> = {apiVersion, data: postedTokenDto};
    await postedUserDtoFrom (postableUserDto);
    const response: Response = await posting (server, subject, apiKeyCode, null, original).expect (201);
    const actual: SiteResponse <PostedTokenDto> = response.body;
    expect (actual.apiVersion).toBe (expected.apiVersion);
    expect (actual.data.accessToken).toMatch (new RegExp (expected.data.accessToken));
    expect (actual.data.refreshToken).toMatch (new RegExp (expected.data.refreshToken));
  });

  it (`returns 408 when ${tokenPosting408a}`, async () => {
    const original: SiteRequest <PostableTokenDto> = postableTokenDto;
    const expected: HttpExceptionBody = error408 (`${tokenPosting408a} for: ${mails [0]}`);
    await postedUserDtoFrom (postableUserDto);
    vi.spyOn (userRepository, `find`).mockRejectedValueOnce (new Error ());
    return posting (server, subject, apiKeyCode, null, original).expect (408).expect (expected);
  });

  it (`returns 422 when ${tokenPosting422a}`, async () => {
    const original: SiteRequest <PostableTokenDto> = {mail: mails [1], word: words [1]};
    const expected: HttpExceptionBody = error422 (`${tokenPosting422a} for: ${mails [1]}`);
    await postedUserDtoFrom (postableUserDto);
    return posting (server, subject, apiKeyCode, null, original).expect (422).expect (expected);
  });

  it (`returns 422 when ${tokenPosting422b}`, async () => {
    const original: SiteRequest <PostableTokenDto> = postableTokenDto;
    const expected: HttpExceptionBody = error422 (`${tokenPosting422b} for: ${mails [0]}`);
    const hashingUtility: HashingUtility = nestApplication.get (HashingUtility);
    await postedUserDtoFrom (postableUserDto);
    vi.spyOn (hashingUtility, `satisfiesHash`).mockRejectedValueOnce (new Error ());
    return posting (server, subject, apiKeyCode, null, original).expect (422).expect (expected);
  });

  it (`returns 400 when ${tokenPosting400a}`, async () => {
    const original: SiteRequest <PostableTokenDto> = {mail: mails [0], word: words [1]};
    const expected: HttpExceptionBody = error400 (`${tokenPosting400a} for: ${mails [0]}`);
    await postedUserDtoFrom (postableUserDto);
    return posting (server, subject, apiKeyCode, null, original).expect (400).expect (expected);
  });

  it (`returns 422 when ${tokenPosting422c}`, async () => {
    const original: SiteRequest <PostableTokenDto> = postableTokenDto;
    const expected: HttpExceptionBody = error422 (`${tokenPosting422c} for: ${mails [0]}`);
    const signingUtility: SigningUtility = nestApplication.get (SigningUtility);
    await postedUserDtoFrom (postableUserDto);
    vi.spyOn (signingUtility, `signedToken`).mockRejectedValueOnce (new Error ());
    return posting (server, subject, apiKeyCode, null, original).expect (422).expect (expected);
  });

});
