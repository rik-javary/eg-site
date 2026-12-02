
import {CallHandler, ExecutionContext, Injectable, NestInterceptor} from "@nestjs/common";
import {ConfigService} from "@nestjs/config";
import {map, Observable} from "rxjs";

export type SiteResponse <T> = {
  apiVersion: string,
  data: T
};

export function siteResponse <T> (configService: ConfigService, data: T):
  SiteResponse <T> {
    const apiVersion: string = configService.get <string> (`egSite.apiVersion`)!;
    return {apiVersion, data};
  }

@Injectable () export class ResponseInterceptor <T> implements NestInterceptor <T, SiteResponse <T>> {

  constructor (private readonly configService: ConfigService) {}

  public intercept <T> (_executionContext: ExecutionContext, callHandler: CallHandler <T>): Observable <SiteResponse <T>> {
    return callHandler
      .handle ()
      .pipe (map (data => siteResponse (this.configService, data)));
  }

}
