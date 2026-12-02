
import {IsJWT} from "class-validator";

export class PostedTokenDto {

  @IsJWT () accessToken: string;
  @IsJWT () refreshToken: string;

}
