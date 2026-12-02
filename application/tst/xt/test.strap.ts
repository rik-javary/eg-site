
import {ModuleMetadata, INestApplication} from "@nestjs/common";
import {TestingModule, Test} from "@nestjs/testing";
import {App} from "supertest/types";
import {AppModule} from "../../src/app.module.js";
import {sockstrap} from "../../src/main.strap.js";

const moduleMetadata: ModuleMetadata = {
  imports: [AppModule]
};

export async function teststrap (): Promise <INestApplication <App>> {
  const testingModule: TestingModule = await Test.createTestingModule (moduleMetadata).compile ();
  const nestApplication: INestApplication <App> = sockstrap (testingModule.createNestApplication ());
  await nestApplication.init ();
  return nestApplication;
}
