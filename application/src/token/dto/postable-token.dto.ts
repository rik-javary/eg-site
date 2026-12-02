
import {IsEmail, MinLength, MaxLength, IsString} from "class-validator";

export class PostableTokenDto {

  @IsEmail ()
  @MinLength (8)
  @MaxLength (96)
  mail: string;

  @IsString ()
  @MinLength (4)
  @MaxLength (96)
  word: string;

}
