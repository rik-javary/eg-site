
import {App} from "supertest/types";
import {Repository} from "typeorm";
import {ConfigService} from "@nestjs/config";
import {HttpExceptionBody, INestApplication} from "@nestjs/common";
import {getRepositoryToken} from "@nestjs/typeorm";
import {SigningUtility} from "../../../src/eg-site/utility/signing.utility.js";
import {SiteResponse} from "../../../src/eg-site/interceptor/response.interceptor.js";
import {GettableUserDto} from "../../../src/user/dto/gettable-user.dto.js";
import {GettedUserDto} from "../../../src/user/dto/getted-user.dto.js";
import {PostableUserDto} from "../../../src/user/dto/postable-user.dto.js";
import {PostedUserDto} from "../../../src/user/dto/posted-user.dto.js";
import {PostableTokenDto} from "../../../src/token/dto/postable-token.dto.js";
import {PostedTokenDto} from "../../../src/token/dto/posted-token.dto.js";
import {User} from "../../../src/user/user.entity.js";
import {dropDatabase, truncateWithFreshIdentity} from "../../xt/dbms.strap.js";
import {teststrap} from "../../xt/test.strap.js";
import {getting, posting} from "../../xt/http.method.js";
import {error408, error422} from "../../xt/http.error.js";
import {userGetting408a, userGetting422a} from "../../../src/user/provider/user-getting.provider.js";

let server: App;
let nestApplication: INestApplication <App>;
let configService: ConfigService;
let userRepository: Repository <User>;
let signingUtility: SigningUtility;
let apiKeyCode: string;

beforeAll (async () => {
  nestApplication = await teststrap ();
  server = nestApplication.getHttpServer ();
  configService = nestApplication.get (ConfigService);
  signingUtility = nestApplication.get (SigningUtility);
  userRepository = nestApplication.get (getRepositoryToken (User));
  apiKeyCode = configService.get <string> (`apiKey.code`)!;
});

afterAll (async () => {
  await nestApplication.close ();
  dropDatabase (configService);
});

const subject: string = `/user`;
const tokenEP: string = `/token`;
const apiVersion: string = `v2609`;
const mail: string = `me@eg.net`;
const word: string = `P6d.`;

async function postedUserDtoFrom (postableUserDto: PostableUserDto): Promise <PostedUserDto> {
  return (await posting (server, subject, apiKeyCode, null, postableUserDto).expect (201)).body.data;
}

async function postedTokenDtoFrom (postableTokenDto: PostableTokenDto): Promise <PostedTokenDto> {
  return (await posting (server, tokenEP, apiKeyCode, null, postableTokenDto).expect (201)).body.data;
}

describe (`UserQuery: GET ${subject}`, () => {

  const postableUserDto: PostableUserDto = {mail, word, conf: word};
  const postableTokenDto: PostableTokenDto = {mail, word};

  let postedUserDto: PostedUserDto;
  let postedTokenDto: PostedTokenDto;
  let gettableUserDto: GettableUserDto;
  let gettedUserDto: GettedUserDto;

  beforeEach (async () => {
      postedUserDto = await postedUserDtoFrom (postableUserDto);
      postedTokenDto = await postedTokenDtoFrom (postableTokenDto);
      gettableUserDto = await signingUtility.signedPayload (postedTokenDto.accessToken);
      gettedUserDto = postedUserDto;
      expect (gettableUserDto.sub).toBe (postedUserDto.id);
  });

  afterEach (async () => {
    await truncateWithFreshIdentity (userRepository);
  });

  it (`returns 200`, async () => {
    const expected: SiteResponse <GettedUserDto> = {apiVersion, data: gettedUserDto};
    return getting (server, subject, apiKeyCode, postedTokenDto.accessToken, {}).expect (200).expect (expected);
  });

  it (`returns 408 when ${userGetting408a}`, async () => {
    const expected: HttpExceptionBody = error408 (`${userGetting408a} for: ${postedUserDto.id}`);
    vi.spyOn (userRepository, `find`).mockRejectedValueOnce (new Error ());
    return getting (server, subject, apiKeyCode, postedTokenDto.accessToken, {}).expect (408).expect (expected);
  });

  it (`returns 422 when ${userGetting422a}`, async () => {
    const expected: HttpExceptionBody = error422 (`${userGetting422a} for: ${postedUserDto.id}`);
    vi.spyOn (userRepository, `find`).mockResolvedValueOnce ([]);
    return getting (server, subject, apiKeyCode, postedTokenDto.accessToken, {}).expect (422).expect (expected);
  });

});
