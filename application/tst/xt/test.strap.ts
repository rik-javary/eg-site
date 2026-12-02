
import {App} from "supertest/types";
import {ModuleMetadata, INestApplication} from "@nestjs/common";
import {TestingModule, Test} from "@nestjs/testing";
import {XtModule} from "./xt.module.js";
import {AppModule} from "../../src/app.module.js";
import {sockstrap} from "../../src/main.strap.js";

const moduleMetadata: ModuleMetadata = {
  imports: [AppModule, XtModule]
};

export async function teststrap (): Promise <INestApplication <App>> {
  const testingModule: TestingModule = await Test.createTestingModule (moduleMetadata).compile ();
  const nestApplication: INestApplication <App> = sockstrap (testingModule.createNestApplication ());
  await nestApplication.init ();
  return nestApplication;
}
