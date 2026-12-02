
import {HttpException, HttpExceptionBody} from "@nestjs/common";

export function error400 (message: string): HttpExceptionBody {
  return HttpException.createBody (message, `Bad Request`, 400);
}

export function error401 (message: string): HttpExceptionBody {
  return HttpException.createBody (message, `Unauthorized`, 401);
}

export function error403 (message: string): HttpExceptionBody {
  return HttpException.createBody (message, `Forbidden`, 403);
}

export function error405 (message: string): HttpExceptionBody {
  return HttpException.createBody (message, `Method Not Allowed`, 405);
}

export function error408 (message: string): HttpExceptionBody {
  return HttpException.createBody (message, `Request Timeout`, 408);
}

export function error412 (message: string): HttpExceptionBody {
  return HttpException.createBody (message, `Precondition Failed`, 412);
}

export function error422 (message: string): HttpExceptionBody {
  return HttpException.createBody (message, `Unprocessable Entity`, 422);
}

export function error500 (message: string): HttpExceptionBody {
  return HttpException.createBody (message, `Internal Service Error`, 500);
}

export function error503 (message: string): HttpExceptionBody {
  return HttpException.createBody (message, `Service Unavailable`, 503);
}
