
import {createParamDecorator, ExecutionContext} from "@nestjs/common";
import {SignedPayload} from "../type/signed-payload.type.js";
import {Signing} from "../enum/signing.enum.js";

function signedPayload (data: unknown, context: ExecutionContext): SignedPayload {
  return {sub: 0, typ: Signing.access, iat: 0, exp: 0, aud: ``, iss: ``};
}

export const Authenticated: any = createParamDecorator (signedPayload);
