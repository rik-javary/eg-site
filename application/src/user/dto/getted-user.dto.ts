
import {IsInt, IsPositive, IsEmail, MinLength, MaxLength} from "class-validator";

export class GettedUserDto {

  @IsInt ()
  @IsPositive ()
  id: number;

  @IsEmail ()
  @MinLength (8)
  @MaxLength (96)
  mail: string;

}
