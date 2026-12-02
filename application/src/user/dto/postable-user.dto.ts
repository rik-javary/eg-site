
import {IsEmail, MinLength, MaxLength, IsString} from "class-validator";

export class PostableUserDto {

  @IsEmail ()
  @MinLength (8)
  @MaxLength (96)
  mail: string;

  @IsString ()
  @MinLength (4)
  @MaxLength (96)
  word: string;

  @IsString ()
  @MinLength (4)
  @MaxLength (96)
  conf: string;

}
