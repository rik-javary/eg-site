
import {App} from "supertest/types";
import {Repository} from "typeorm";
import {ConfigService} from "@nestjs/config";
import {HttpExceptionBody, INestApplication} from "@nestjs/common";
import {getRepositoryToken} from "@nestjs/typeorm";
import {SiteRequest} from "../../../src/eg-site/interceptor/request.interceptor.js";
import {SiteResponse} from "../../../src/eg-site/interceptor/response.interceptor.js";
import {HashingUtility} from "../../../src/eg-site/utility/hashing.utility.js";
import {PostableUserDto} from "../../../src/user/dto/postable-user.dto.js";
import {PostedUserDto} from "../../../src/user/dto/posted-user.dto.js";
import {User} from "../../../src/user/user.entity.js";
import {teststrap} from "../../xt/test.strap.js";
import {dropDatabase, truncateWithFreshIdentity} from "../../xt/dbms.strap.js";
import {posting} from "../../xt/http.method.js";
import {error408, error412, error422} from "../../xt/http.error.js";
import {userPosting422a, userPosting408a, userPosting412a, userPosting422b, userPosting408b} from "../../../src/user/provider/user-posting.provider.js";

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

const subject: string = `/user`;
const apiVersion: string = `v2609`;
const userId: number = 1;
const mail: string = `me@eg.net`;
const words: string [] = [`P6d.`, `P6d!`, `P6d?`];

describe (`UserCommand: POST ${subject}`, () => {

  const postableUserDto: PostableUserDto = {mail, word: words [0], conf: words [0]};
  const postedUserDto  : PostedUserDto   = {id: userId, mail};

  afterEach (async () => {
    await truncateWithFreshIdentity (userRepository);
  });

  it (`returns 201`, async () => {
    const original: SiteRequest <PostableUserDto> = postableUserDto;
    const expected: SiteResponse <PostedUserDto> = {apiVersion, data: postedUserDto};
    return posting (server, subject, apiKeyCode, null, original).expect (201).expect (expected);
  });

  it (`returns 412 when ${userPosting412a}`, async () => {
    const original: SiteRequest <PostableUserDto> = {mail, word: words [1], conf: words [2]};
    const expected: HttpExceptionBody = error412 (`${userPosting412a} for: ${mail}`);
    return posting (server, subject, apiKeyCode, null, original).expect (412).expect (expected);
  });

  it (`returns 408 when ${userPosting408a}`, async () => {
    const original: SiteRequest <PostableUserDto> = postableUserDto;
    const expected: HttpExceptionBody = error408 (`${userPosting408a} for: ${mail}`);
    vi.spyOn (userRepository, `find`).mockRejectedValueOnce (new Error ());
    return posting (server, subject, apiKeyCode, null, original).expect (408).expect (expected);
  });

  it.skip (`returns 422 when ${userPosting422a}`, async () => {  // skipped until the return step
    const original: SiteRequest <PostableUserDto> = postableUserDto;
    const expected: HttpExceptionBody = error422 (`${userPosting422a} for: ${mail}`);
    const postableUserDtoSiteRequest: SiteRequest <PostableUserDto> = original;
    await posting (server, subject, apiKeyCode, null, postableUserDtoSiteRequest).expect (201);
    return posting (server, subject, apiKeyCode, null, original).expect (422).expect (expected);
  });

  it (`returns 422 when ${userPosting422b}`, async () => {
    const original: SiteRequest <PostableUserDto> = postableUserDto;
    const expected: HttpExceptionBody = error422 (`${userPosting422b} for: ${mail}`);
    const hashingUtility: HashingUtility = nestApplication.get (HashingUtility);
    vi.spyOn (hashingUtility, `hashedPassword`).mockRejectedValueOnce (new Error ());
    return posting (server, subject, apiKeyCode, null, original).expect (422).expect (expected);
  });

  it (`returns 408 when ${userPosting408b}`, async () => {
    const original: SiteRequest <PostableUserDto> = postableUserDto;
    const expected: HttpExceptionBody = error408 (`${userPosting408b} for: ${mail}`);
    vi.spyOn (userRepository, `save`).mockRejectedValueOnce (new Error ());
    return posting (server, subject, apiKeyCode, null, original).expect (408).expect (expected);
  });

});
