
import {App} from "supertest/types.js";
import {INestApplication} from "@nestjs/common";
import {ConfigService} from "@nestjs/config";
import {teststrap} from "../xt/test.strap.js";

let server: App;
let nestApplication: INestApplication <App>;
let subject: ConfigService;

beforeEach (async () => {
  nestApplication = await teststrap ();
  server = nestApplication.getHttpServer ();
  subject = nestApplication.get (ConfigService);
});

afterEach (async () => {
  await nestApplication.close ();
});

describe (`Eponymous Test`, () => {

  it (`finds the eponymous configuration: environment`, () => {
    const original: string = `egSite.environment`;
    const expected: string = `itn`;
    const actual  : string = subject.get <string> (original)!;
    expect (actual).toBe (expected);
  });

  it (`finds the eponymous configuration: apiVersion`, () => {
    const original: string = `egSite.apiVersion`;
    const expected: string = `v2609`;
    const actual  : string = subject.get <string> (original)!;
    expect (actual).toBe (expected);
  });

});
