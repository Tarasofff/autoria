import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "iterations_log" })
export class IterationLogEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column("datetime")
  createdAt: Date;
}
