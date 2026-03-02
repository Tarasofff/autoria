import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  BeforeInsert,
  ManyToOne,
  JoinColumn
} from "typeorm";

import { SellerHistory } from "../../../interfaces/history/sellerHistory";
import { SellerEntity } from "../seller.entity";

@Entity({ name: "seller_history" })
export class SellerHistoryEntity implements SellerHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column("smallint", { unsigned: true, width: 5 })
  countOfActiveAuto: number;

  @Column("smallint", { unsigned: true, width: 5 })
  countOfSoldAuto: number;

  @Column("datetime")
  createdAt: Date;

  @ManyToOne(type => SellerEntity)
  @JoinColumn()
  seller: SellerEntity;

  @BeforeInsert()
  setCreateTimeMarks() {
    this.createdAt = new Date();
  }
}
