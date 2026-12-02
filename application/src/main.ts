
import {Server} from "http";
import {NestFactory} from "@nestjs/core";
import {INestApplication} from "@nestjs/common";
import {AppModule} from "./app.module.js";

async function bootstrap () {
  const nestApplication: INestApplication <Server> = await NestFactory.create (AppModule);
  await nestApplication.listen (process.env.PORT ?? 3000);
}

await bootstrap ();
