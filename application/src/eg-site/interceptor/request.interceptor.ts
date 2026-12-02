
import {CallHandler, ExecutionContext, Injectable, NestInterceptor} from "@nestjs/common";
import {Observable} from "rxjs";

export type SiteRequest <T> = T;

export function siteRequest <T> (data: T): SiteRequest <T> {
  return data;
}

@Injectable ()
export class RequestInterceptor <T> implements NestInterceptor <SiteRequest <T>, T> {

  public intercept <T> (executionContext: ExecutionContext, callHandler: CallHandler <SiteRequest <T>>): Observable <T> {
    const request = executionContext.switchToHttp ().getRequest ();
    request.body = siteRequest <T> (request.body);
    return callHandler.handle ();
  }

}
