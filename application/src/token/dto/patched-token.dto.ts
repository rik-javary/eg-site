
import {IsJWT} from "class-validator";

export class PatchedTokenDto {

  @IsJWT () accessToken: string;
  @IsJWT () refreshToken: string;

}
