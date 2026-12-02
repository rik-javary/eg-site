
import {SetMetadata} from "@nestjs/common";
import {Authenticatee} from "../enum/authenticatee.enum.js";

export const Authenticator =
  (authenticateeGem: Authenticatee) =>
    SetMetadata (`place`, authenticateeGem);
