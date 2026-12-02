
import {createParamDecorator, ExecutionContext} from "@nestjs/common";
import {SignedPayload} from "../type/signed-payload.type.js";
import {SIGNED_PAYLOAD_KEY} from "../constant/authenticator.constant.js";

function signedPayload (data: unknown, context: ExecutionContext): SignedPayload {
  const request = context.switchToHttp ().getRequest ();
  const signedPayload: SignedPayload = (request as any) [SIGNED_PAYLOAD_KEY];
  return signedPayload;
}

export const Authenticated:
 any =
   createParamDecorator (signedPayload);
