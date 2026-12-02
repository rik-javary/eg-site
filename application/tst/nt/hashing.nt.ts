
import {App} from "supertest/types.js";
import {INestApplication} from "@nestjs/common";
import {ConfigService} from "@nestjs/config";
import {teststrap} from "../xt/test.strap.js";
import {HashingUtility} from "../../src/eg-site/utility/hashing.utility.js";

let server: App;
let nestApplication: INestApplication <App>;
let configService: ConfigService;
let subject: HashingUtility;

beforeEach (async () => {
  nestApplication = await teststrap ();
  server = nestApplication.getHttpServer ();
  configService = nestApplication.get (ConfigService);
  subject = nestApplication.get (HashingUtility);
});

afterEach (async () => {
  await nestApplication.close ();
});

describe (`Hashing Test`, () => {

  it (`hashes and verfies`, async () => {
    const password: string  = `P6d.`;
    const hashed  : string  = await subject.hashedPassword (password);
    const checked : boolean = await subject.satisfiesHash (password, hashed);
    expect (checked).toBe (true);
  });

});
