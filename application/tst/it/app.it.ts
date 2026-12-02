
import {App} from "supertest/types.js";
import {INestApplication} from "@nestjs/common";
import {teststrap} from "../xt/test.strap.js";
import {getting} from "../xt/http.method.js";

let server: App;
let nestApplication: INestApplication <App>;

beforeEach (async () => {
  nestApplication = await teststrap ();
  server = nestApplication.getHttpServer ();
});

afterEach (async () => {
  await nestApplication.close ();
});

const subject: string = `/`;

describe (`App: GET ${subject}`, () => {

  it (`returns 200`, () => {
    const expected: string = `Hello, World!`;
    return getting (server, subject, null, null, {}).expect (200).expect (expected);
  });

});
