
import {App} from "supertest/types.js";
import {Test, TestingModule} from "@nestjs/testing";
import {INestApplication} from "@nestjs/common";
import {AppModule} from "../../src/app.module.js";
import request from "supertest";

let server: App;
let nestApplication: INestApplication <App>;

beforeEach (async () => {
  const moduleFixture: TestingModule = await Test
    .createTestingModule ({imports: [AppModule]})
    .compile ();
  nestApplication = moduleFixture.createNestApplication ();
  server = nestApplication.getHttpServer ();
  await nestApplication.init ();
});

afterEach (async () => {
  await nestApplication.close ();
});

const subject: string = `/`;

describe (`App: GET ${subject}`, () => {

  it (`returns 200`, () => {
    const expected: string = `Hello, World!`;
    return request (server)
      .get (subject)
      .accept (`application/json`)
      .set (`content-type`, `application/json`)
      .expect (200)
      .expect (expected);
  });

});
