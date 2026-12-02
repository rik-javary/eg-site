
import {App} from "supertest/types.js";
import {INestApplication} from "@nestjs/common";
import {ConfigService} from "@nestjs/config";
import {Signable} from "../../src/eg-site/type/signable.type.js";
import {SignedToken} from "../../src/eg-site/type/signed-token.type.js";
import {SignedPayload} from "../../src/eg-site/type/signed-payload.type.js";
import {SigningUtility} from "../../src/eg-site/utility/signing.utility.js";
import {teststrap} from "../xt/test.strap.js";
import {Signing} from "../../src/eg-site/enum/signing.enum.js";

let server: App;
let nestApplication: INestApplication <App>;
let configService: ConfigService;
let subject: SigningUtility;

beforeEach (async () => {
  nestApplication = await teststrap ();
  server = nestApplication.getHttpServer ();
  configService = nestApplication.get (ConfigService);
  subject = nestApplication.get (SigningUtility);
});

afterEach (async () => {
  await nestApplication.close ();
});

describe (`Signing Test`, () => {

  it (`finds the signing configuration`, async () => {
    const original: string = `signing.refreshTtl`;
    const expected: number = 86_400;
    const actual  : number = configService.get <number> (original)!;
    expect (actual).toBe (expected);
  });

  it (`generates a token`, async () => {
    const signable   : Signable = {id: 0, mail: ``, admin: false};
    const signedToken: SignedToken = await subject.signedToken (signable);
    expect (signedToken.accessToken).not.toBe (null);
    expect (signedToken.refreshToken).not.toBe (null);
  });

  it (`verifies an access token`, async () => {
    const signable      : Signable      = {id: 0, mail: ``, admin: false};
    const signedToken   : SignedToken   = await subject.signedToken (signable);
    const signedPayload : SignedPayload = await subject.signedPayload (signedToken.accessToken);
    expect (signedPayload.typ).toBe (Signing.access);
    expect (signedPayload.sub).toBe (signable.id);
    expect (signedPayload.mail).toBe (signable.mail);
    expect (signedPayload.admin).toBe (signable.admin);
    expect (signedPayload.aud).toBe (`localhost:3000`);
    expect (signedPayload.iss).toBe (`localhost:3000`);
  });

  it (`verifies an refresh token`, async () => {
    const signable      : Signable      = {id: 0, mail: ``, admin: false};
    const signedToken   : SignedToken   = await subject.signedToken (signable);
    const signedPayload : SignedPayload = await subject.signedPayload (signedToken.refreshToken);
    expect (signedPayload.typ).toBe (Signing.refresh);
    expect (signedPayload.sub).toBe (signable.id);
  });

  it (`rejects a corrupt token`, async () => {
    const signable    : Signable    = {id: 0, mail: ``, admin: false};
    const signedToken : SignedToken = await subject.signedToken (signable);
    const accessToken : string      = signedToken.accessToken;
    const corruptToken: string      = accessToken.slice (0, -1) + (accessToken.endsWith (`a`)? `b`: `a`);
    await expect (subject.signedPayload (corruptToken)).rejects.toThrow ();
  });

});
