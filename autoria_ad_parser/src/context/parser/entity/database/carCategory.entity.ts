import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

import { BaseTimestampableEntity } from "./baseTimestampableEntity";
import { Visitor } from "../site/Visitor";
import { VisitorAcceptor } from "./VisitorAcceptor";

@Entity({ name: "car_category" })
export class CarCategoryEntity extends BaseTimestampableEntity
  implements VisitorAcceptor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column("int", { unique: true })
  apiId: number;

  @Column("varchar")
  title: string;

  accept(visitor: Visitor) {
    visitor.visitEntity(this);
  }
}
