
import {IsJWT} from "class-validator";

export class PatchableTokenDto {

  @IsJWT () refreshToken: string

}
