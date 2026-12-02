
import {Reflector} from "@nestjs/core";
import {ClassSerializerInterceptor, INestApplication, ValidationPipe} from "@nestjs/common";

export function sockstrap <T> (nestApplication: INestApplication <T>): INestApplication <T> {
  const nestApplicationReflector: Reflector = nestApplication.get (Reflector);
  const classSerializerInterceptor: ClassSerializerInterceptor = new ClassSerializerInterceptor (nestApplicationReflector);
  const validationPipe: ValidationPipe = new ValidationPipe ({transform: true});
  nestApplication.useGlobalInterceptors (classSerializerInterceptor);
  nestApplication.useGlobalPipes (validationPipe);
  return nestApplication;
}
