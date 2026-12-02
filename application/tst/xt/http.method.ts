
import request, {Test} from "supertest";
import {App} from "supertest/types";

export function getting (
  server: App,
  subject: string,
  apiKeyCode: null | string,
  accessToken: null | string,
  original: object
): Test {
  if (apiKeyCode && accessToken)
    return request (server)
      .get (subject)
      .query (original)
      .accept (`application/json`)
      .set (`authorization`, `Bearer ${accessToken}`)
      .set (`x-api-key`, apiKeyCode);
  else if (apiKeyCode)
    return request (server)
      .get (subject)
      .query (original)
      .accept (`application/json`)
      .set (`x-api-key`, apiKeyCode);
  else
    return request (server)
      .get (subject)
      .query (original)
      .accept (`application/json`);
}

export function posting (
  server: App,
  subject: string,
  apiKeyCode: null | string,
  accessToken: null | string,
  original: string | object
): Test {
  if (apiKeyCode && accessToken)
    return request (server)
      .post (subject)
      .accept (`application/json`)
      .type (`json`)
      .set (`authorization`, `Bearer ${accessToken}`)
      .set (`x-api-key`, apiKeyCode)
      .send (original);
  else if (apiKeyCode)
    return request (server)
      .post (subject)
      .accept (`application/json`)
      .type (`json`)
      .set (`x-api-key`, apiKeyCode)
      .send (original);
  else
    return request (server)
      .post (subject)
      .accept (`application/json`)
      .type (`json`)
      .set (`content-type`, `application/json`)
      .send (original);
}

export function patching (
  server: App,
  subject: string,
  apiKeyCode: null | string,
  accessToken: null | string,
  original: string | object
): Test {
  if (apiKeyCode && accessToken)
    return request (server)
      .patch (subject)
      .accept (`application/json`)
      .type (`json`)
      .set (`authorization`, `Bearer ${accessToken}`)
      .set (`x-api-key`, apiKeyCode)
      .send (original);
  else if (apiKeyCode)
    return request (server)
      .patch (subject)
      .accept (`application/json`)
      .type (`json`)
      .set (`x-api-key`, apiKeyCode)
      .send (original);
  else
    return request (server)
      .patch (subject)
      .accept (`application/json`)
      .type (`json`)
      .set (`content-type`, `application/json`)
      .send (original);
}
