
import {Injectable} from "@nestjs/common";
import bcrypt from "bcrypt";

@Injectable ()
export class HashingUtility {

  public async hashedPassword (unhashedPassword: string | Buffer): Promise <string> {
    const salt = await bcrypt.genSalt ();
    return bcrypt.hash (unhashedPassword, salt);
  }

  public async satisfiesHash (unhashedPassword: string | Buffer, hashedPassword: string): Promise <boolean> {
    return bcrypt.compare (unhashedPassword, hashedPassword);
  }

}
