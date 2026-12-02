
import {Signing} from "../enum/signing.enum.js";

export type SignedPayload = {
  sub: number,
  typ: Signing,
  mail?: string,
  admin?: boolean,
  iat: number,
  exp: number,
  aud: string,
  iss: string
};
