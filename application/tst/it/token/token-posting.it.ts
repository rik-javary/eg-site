
import {App} from "supertest/types";
import {Repository} from "typeorm";
import {ConfigService} from "@nestjs/config";
import {HttpExceptionBody, INestApplication} from "@nestjs/common";
import {getRepositoryToken} from "@nestjs/typeorm";
import {SiteRequest} from "../../../src/eg-site/interceptor/request.interceptor.js";
import {SiteResponse} from "../../../src/eg-site/interceptor/response.interceptor.js";
import {PostableTokenDto} from "../../../src/token/dto/postable-token.dto.js";
import {PostedTokenDto} from "../../../src/token/dto/posted-token.dto.js";
import {User} from "../../../src/user/user.entity.js";
import {dropDatabase, truncateWithFreshIdentity} from "../../xt/dbms.strap.js";
import {teststrap} from "../../xt/test.strap.js";
import {posting} from "../../xt/http.method.js";
import {error408} from "../../xt/http.error.js";
import {tokenPosting408a} from "../../../src/token/provider/token-posting.provider.js";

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

const subject: string = `/token`;
const apiVersion: string = `v2609`;
const mails: string [] = [`me@eg.net`, `thou@thy.net`];
const words: string [] = [`P6d.`, `P6d!`, `P6d?`];

describe (`TokenCommand: POST ${subject}`, () => {

  const postableTokenDto: PostableTokenDto = {mail: mails [0], word: words [0]};
  const postedTokenDto  : PostedTokenDto   = {accessToken: ``, refreshToken: ``};

  afterEach (async () => {
    await truncateWithFreshIdentity (userRepository);
  });

  it (`returns 201`, async () => {
    const original: SiteRequest <PostableTokenDto> = postableTokenDto;
    const expected: SiteResponse <PostedTokenDto> = {apiVersion, data: postedTokenDto};
    return posting (server, subject, apiKeyCode, null, original).expect (201).expect (expected);
  });

  it (`returns 408 when ${tokenPosting408a}`, async () => {
    const original: SiteRequest <PostableTokenDto> = postableTokenDto;
    const expected: HttpExceptionBody = error408 (`${tokenPosting408a} for: ${mails [0]}`);
    vi.spyOn (userRepository, `find`).mockRejectedValueOnce (new Error ());
    return posting (server, subject, apiKeyCode, null, original).expect (408).expect (expected);
  });

});
