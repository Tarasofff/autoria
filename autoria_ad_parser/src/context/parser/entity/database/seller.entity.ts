import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  OneToMany,
  JoinColumn
} from "typeorm";

import { CarEntity } from "./car.entity";
import { AutoriaApiSeller } from "../../interfaces/autoriaApiSeller";
import { Visitor } from "../site/Visitor";
import { VisitorAcceptor } from "./VisitorAcceptor";

@Entity({ name: "seller" })
export class SellerEntity extends Visitor
  implements AutoriaApiSeller, VisitorAcceptor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column("int", { unique: true })
  siteId: number;

  @Column("varchar", { nullable: true, length: 255 })
  siteName: string;

  @Column("varchar", { nullable: true, length: 100 })
  city: string | null;

  @Column("smallint", { unsigned: true, width: 5 })
  countOfActiveAuto: number;

  @Column("smallint", { unsigned: true, width: 5 })
  countOfSoldAuto: number;

  @Column("varchar", { nullable: true, length: 255 })
  email: string | null;

  @Column("varchar", { nullable: true, length: 40 })
  phone: string | null;

  @Column("varchar", { nullable: true, length: 20 })
  type: string | null;

  @Column("datetime", { nullable: true })
  registeredDate: Date | null;

  @Column("varchar", { nullable: true, default: null })
  region: string | null;

  @OneToMany(
    type => CarEntity,
    car => car.seller,
    {
      onDelete: "RESTRICT"
    }
  )
  @JoinColumn()
  cars: CarEntity[];

  accept(visitor: Visitor) {
    visitor.visitEntity(this);
  }
}
