
import {Request} from "express";
import {Reflector} from "@nestjs/core";
import {CanActivate, ExecutionContext, ForbiddenException, Injectable, UnauthorizedException} from "@nestjs/common";
import {SignedPayload} from "../type/signed-payload.type.js";
import {SigningUtility} from "../utility/signing.utility.js";
import {Signing} from "../enum/signing.enum.js";
import {Authenticatee} from "../enum/authenticatee.enum.js";
import {AUTHENTICATEE_KEY, SIGNED_PAYLOAD_KEY} from "../constant/authenticator.constant.js";

export const authenticator403: string = `thou art forbidden`;
export const authenticator401: string = `thou art unauthorised`;

@Injectable ()
export class AuthenticatorGuard implements CanActivate {

  constructor (
    private readonly reflector: Reflector,
    private readonly signingUtility: SigningUtility
  ) {}

  public async canActivate (context: ExecutionContext): Promise <boolean> {
    const sought: Authenticatee = await this.sought (context);
    await this.acceptSoughtOr403 (sought);
    const request: Request = context.switchToHttp ().getRequest ();
    const token: string | undefined = await this.token (request);
    const found: Authenticatee = await this.found (request, token);
    return this.allowsAccessOr401 (sought, found);
  }

  private async sought (context: ExecutionContext): Promise <Authenticatee> {
    return this.reflector.getAllAndOverride <Authenticatee> (
      AUTHENTICATEE_KEY,
      [context.getHandler (), context.getClass ()]
    );
  }

  private async acceptSoughtOr403 (authenticatee: Authenticatee): Promise <void> {
    if (authenticatee >= 0) return;
    else throw new ForbiddenException (authenticator403);
  }

  private async token (request: Request): Promise <string | undefined> {
    const [, token] = request.headers.authorization?.split (` `)?? [];
    return token;
  }

  private async found (request: Request, token: string | undefined): Promise <Authenticatee> {
    if (token) return await this.verifiedAuthenticatee (request, token);
    else return Authenticatee.anon;
  }

  private async verifiedAuthenticatee (request: Request, token: string): Promise <Authenticatee> {
    try {return await this.accessingAuthenticatee (request, token);}
    catch (error: unknown) {return Authenticatee.anon;}
  }

  private async accessingAuthenticatee (request: Request, token: string): Promise <Authenticatee> {
    const payload: SignedPayload = await this.signingUtility.signedPayload (token);
    if (payload.typ === Signing.access) (request as any) [SIGNED_PAYLOAD_KEY] = payload;
    return payload.typ === Signing.access?
        payload.admin?
          Authenticatee.admin:
          Authenticatee.bearer:
        Authenticatee.anon;
  }

  private async allowsAccessOr401 (sought: Authenticatee, found: Authenticatee): Promise <boolean> {
    if (found >= sought) return true;
    else throw new UnauthorizedException (`${authenticator401}: ${Authenticatee [found]} < ${Authenticatee [sought]}`);
  }

}
