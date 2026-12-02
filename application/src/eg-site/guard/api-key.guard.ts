
import {Request} from "express";
import {CanActivate, ExecutionContext, Injectable, UnauthorizedException} from "@nestjs/common";
import {ConfigService} from "@nestjs/config";

export const apiKey401a = `the API key is missing`;
export const apiKey401b = `the API keys are too many`;
export const apiKey401c = `the API key is incorrect`;

@Injectable ()
export class ApiKeyGuard implements CanActivate {

  constructor (private readonly configService: ConfigService) {}

  public async canActivate (context: ExecutionContext): Promise <boolean> {
    const codeSought: string = await this.codeSought ()!;
    const codeFound : string = await this.codeFoundOr401ab (context);
    return await this.allowsAccessOr401c (codeSought, codeFound);
  }

  private async codeSought (): Promise <string> {
    return this.configService.get <string> (`apiKey.code`)!;
  }

  private async codeFoundOr401ab (context: ExecutionContext): Promise <string> {
    const request: Request = context.switchToHttp ().getRequest ();
    const found: string | string [] | undefined = request.headers [`x-api-key`];
    if (typeof found === `string` && found.includes (`,`)) throw new UnauthorizedException (`${apiKey401b}: ${found}`);
    else if (typeof found === `string`) return found;
    else if (Array.isArray (found)) throw new UnauthorizedException (`${apiKey401b}: ${found}`);
    else throw new UnauthorizedException (apiKey401a);
  }

  private async allowsAccessOr401c (sought: string, found: string): Promise <boolean> {
    if (sought === found) return true;
    else throw new UnauthorizedException (`${apiKey401c}: ${sought} !== ${found}`);
  }

}
