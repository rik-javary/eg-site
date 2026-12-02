
import {Server} from "http";
import {NestFactory} from "@nestjs/core";
import {INestApplication} from "@nestjs/common";
import {AppModule} from "./app.module.js";
import {sockstrap} from "./main.strap.js";

async function bootstrap () {
  const nestApplication0: INestApplication <Server> = await NestFactory.create (AppModule);
  const nestApplication1: INestApplication <Server> = sockstrap (nestApplication0);
  await nestApplication1.listen (process.env.PORT ?? 3000);
}

await bootstrap ();
