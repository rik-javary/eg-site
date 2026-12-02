
import {Test, TestingModule} from "@nestjs/testing";
import {AppController} from "../../src/app.controller.js";
import {AppService} from "../../src/app.service.js";

let appController: AppController;

beforeEach (async () => {
  const testingModule: TestingModule = await Test
    .createTestingModule ({controllers: [AppController], providers: [AppService]})
    .compile ();
  appController = testingModule.get <AppController> (AppController);
});

describe (`AppController`, () => {

  it (`should return the expected string`, async () => {
    const expected: string = `Hello, World!`;
    const actual  : string = await appController.getHello ();
    expect (actual).toBe (expected);
  });

});
