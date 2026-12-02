
import {Reflector} from "@nestjs/core";
import {CanActivate, ExecutionContext, Injectable} from "@nestjs/common";
import {SigningUtility} from "../utility/signing.utility.js";

@Injectable ()
export class AuthenticatorGuard implements CanActivate {

  constructor (
    private readonly reflector: Reflector,
    private readonly signingUtility: SigningUtility
  ) {}

  public async canActivate (context: ExecutionContext): Promise <boolean> {
    return true;
  }

}
