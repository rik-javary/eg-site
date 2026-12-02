
import {Injectable, Inject} from "@nestjs/common";
import {type ConfigType} from "@nestjs/config";
import {JwtService} from "@nestjs/jwt";
import {Signing} from "../enum/signing.enum.js";
import {Signable} from "../type/signable.type.js";
import {SignedToken} from "../type/signed-token.type.js";
import {SignedPayload} from "../type/signed-payload.type.js";
import {signingConfig} from "../config/signing.config.js";

@Injectable ()
export class SigningUtility {

  constructor (
    private readonly jwtService: JwtService,
    @Inject (signingConfig.KEY) private readonly signingCfg: ConfigType <typeof signingConfig>
  ) {}

  public async signedToken <Signee extends Signable> (signee: Signee): Promise <SignedToken> {
    const [accessToken, refreshToken] = await Promise
    .all ([
      this.signedJwt (signee.id, this.signingCfg.accessTtl, Signing.access, {mail: signee.mail, admin: signee.admin}),
      this.signedJwt (signee.id, this.signingCfg.refreshTtl, Signing.refresh)
    ]);
    return {accessToken, refreshToken};
  }

  private async signedJwt <Type> (signeeId: number, expiresIn: number, typ: Signing, payload?: Type): Promise <string> {
    return await this.jwtService.signAsync (
      {
        sub: signeeId,
        typ,
        ... payload
      },
      {
        audience: this.signingCfg.audience,
        issuer: this.signingCfg.issuer,
        secret: this.signingCfg.secret,
        expiresIn
      }
    );
  }

  public async signedPayload (token: string): Promise <SignedPayload> {
    return await this.jwtService.verifyAsync (token, this.signingCfg);
  }

}
