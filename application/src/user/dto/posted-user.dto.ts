
import {IsEmail, MinLength, MaxLength, IsInt, IsPositive} from "class-validator";

export class PostedUserDto {

  @IsInt ()
  @IsPositive ()
  id: number;

  @IsEmail ()
  @MinLength (8)
  @MaxLength (96)
  mail: string;

}
