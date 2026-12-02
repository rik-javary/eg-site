
import {App} from "supertest/types.js";
import {DataSource} from "typeorm";
import {INestApplication} from "@nestjs/common";
import {ConfigService} from "@nestjs/config";
import {teststrap} from "../xt/test.strap.js";
import {dropDatabase} from "../xt/dbms.strap.js";

let server: App;
let nestApplication: INestApplication <App>;
let configService: ConfigService;
let subject: DataSource;

beforeEach (async () => {
  nestApplication = await teststrap ();
  server = nestApplication.getHttpServer ();
  configService = nestApplication.get (ConfigService);
  subject = nestApplication.get (DataSource);
});

afterEach (async () => {
  await nestApplication.close ();
  await dropDatabase (configService);
});

describe (`DBMS Test`, () => {

  it (`finds the dbms configuration`, async () => {
    const original: string = `dbms.user`;
    const expected: string = `eg`;
    const actual  : string = configService.get <string> (original)!;
    expect (actual).toBe (expected);
  });

  it (`finds the expected PG DBMS`, async () => {
    const original: string = `dbms.base`;
    const expected: string = configService.get <string> (original)!;
    const [{current_database: actual}]: any = await subject.query (`SELECT current_database ()`);
    expect (actual).toBe (expected);
  });

});
