
import {Reflector} from "@nestjs/core";
import {ConfigService} from "@nestjs/config";
import {ClassSerializerInterceptor, INestApplication, ValidationPipe} from "@nestjs/common";
import {RequestInterceptor} from "./eg-site/interceptor/request.interceptor.js";
import {ResponseInterceptor} from "./eg-site/interceptor/response.interceptor.js";
import {ApiKeyGuard} from "./eg-site/guard/api-key.guard.js";
import {AuthenticatorGuard} from "./eg-site/guard/authenticator.guard.js";
import {SigningUtility} from "./eg-site/utility/signing.utility.js";

export function sockstrap <T> (nestApplication: INestApplication <T>): INestApplication <T> {
  const nestApplicationReflector: Reflector = nestApplication.get (Reflector);
  const classSerializerInterceptor: ClassSerializerInterceptor = new ClassSerializerInterceptor (nestApplicationReflector);
  const validationPipe: ValidationPipe = new ValidationPipe ({transform: true});
  const requestInterceptor: RequestInterceptor <unknown> = new RequestInterceptor ();
  const responseInterceptor: ResponseInterceptor <unknown> = new ResponseInterceptor (nestApplication.get (ConfigService));
  const apiKeyGuard = new ApiKeyGuard (nestApplication.get (ConfigService));
  const authenticatorGuard = new AuthenticatorGuard (nestApplication.get (Reflector), nestApplication.get (SigningUtility));
  nestApplication.useGlobalPipes (validationPipe);
  nestApplication.useGlobalInterceptors (classSerializerInterceptor, requestInterceptor, responseInterceptor);
  nestApplication.useGlobalGuards (apiKeyGuard, authenticatorGuard);
  return nestApplication;
}
