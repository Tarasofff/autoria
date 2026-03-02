import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  BeforeInsert,
  ManyToOne,
  JoinColumn
} from "typeorm";

import { CarHistory } from "../../../interfaces/history/carHistory";
import { CarEntity } from "../car.entity";

@Entity({ name: "car_history" })
export class CarHistoryEntity implements CarHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column("boolean")
  isActive: boolean;

  @Column("int", { nullable: true })
  USD: number | null;

  @Column("datetime")
  createdAt: Date;

  @ManyToOne(type => CarEntity)
  @JoinColumn()
  car: CarEntity;

  @BeforeInsert()
  setCreateTimeMarks() {
    this.createdAt = new Date();
  }
}
