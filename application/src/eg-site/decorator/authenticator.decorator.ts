
import {SetMetadata} from "@nestjs/common";
import {Authenticatee} from "../enum/authenticatee.enum.js";
import {AUTHENTICATEE_KEY} from "../constant/authenticator.constant.js";

export const Authenticator =
  (authenticateeGem: Authenticatee) =>
    SetMetadata (AUTHENTICATEE_KEY, authenticateeGem);
