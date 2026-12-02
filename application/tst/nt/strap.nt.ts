
import {App} from "supertest/types";
import {INestApplication} from "@nestjs/common";
import {teststrap} from "../xt/test.strap.js";

let server: App;
let nestApplication: INestApplication <App>;

beforeEach (async () => {
  nestApplication = await teststrap ();
  server = nestApplication.getHttpServer ();
});


afterEach (async () => {
  await nestApplication.close ();
});

describe (`Strap Test`, () => {

  it (`succeeds`, async () => {});

});
