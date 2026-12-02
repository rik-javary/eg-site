
import {Exclude} from "class-transformer";
import {Column, Entity, PrimaryGeneratedColumn} from "typeorm";

@Entity () export class User {

  @PrimaryGeneratedColumn () id: number;

  @Column ({
    type: `varchar`,
    length: 96,
    nullable: false,
    unique: true
  })
  mail: string;

  @Column ({
    type: `varchar`,
    length: 60,
    nullable: false,
    unique: false
  })
  @Exclude ()
  word: string;

}
