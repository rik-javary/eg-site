
import {Controller, Get} from "@nestjs/common";
import {SignedToken} from "../../src/eg-site/type/signed-token.type.js";
import {type SignedPayload} from "../../src/eg-site/type/signed-payload.type.js";
import {SigningUtility} from "../../src/eg-site/utility/signing.utility.js";
import {Authenticator} from "../../src/eg-site/decorator/authenticator.decorator.js";
import {Authenticated} from "../../src/eg-site/decorator/authenticated.decorator.js";

export const xtAnon  : string = `thou art authorised for anon`;
export const xtBearer: string = `thou art authorised for bearer`;
export const xtAdmin : string = `thou art authorised for admin`;
export const xtNoOne : string = `here is no @Authenticator (Authenticatee)`;
export const xtSigned: string = `here is an @Authenticated signed payload`;

@Controller (`/xt`)
export class XtController {

  constructor (private readonly signingUtility: SigningUtility) {}

  @Get (`/anon`)
  @Authenticator ()
  public async gettingAsAnon (): Promise <string> {return xtAnon;}

  @Get (`/bearer`)
  @Authenticator ()
  public async gettingAsBearer (): Promise <string> {return xtBearer;}

  @Get (`/admin`)
  @Authenticator ()
  public async gettingAsAdmin (): Promise <string> {return xtAdmin;}

  @Get (`/no-one`)
  public async gettingNotPossible (): Promise <string> {return xtNoOne;}

  @Get (`/signed`)
  @Authenticator ()
  public async gettingPossible (@Authenticated () signedPayload: SignedPayload): Promise <string> {
    return `${xtSigned}: ${signedPayload}`;
  }

  @Get (`/token-bearer`)
  @Authenticator ()
  public async gettingToken (): Promise <SignedToken> {
    return await this.signingUtility.signedToken ({id: 0, mail: `me@eg.net`, admin: false});
  }

  @Get (`/token-admin`)
  @Authenticator ()
  public async gettingAdminToken (): Promise <SignedToken> {
    return await this.signingUtility.signedToken ({id: 0, mail: `me@eg.net`, admin: true});
  }

}
