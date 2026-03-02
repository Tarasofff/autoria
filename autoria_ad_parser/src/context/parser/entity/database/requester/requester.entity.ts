import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "requester" })
export class RequesterEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column("boolean")
  isActive: boolean;

  @Column("int")
  requestsPerMinute: number;

  @Column("datetime")
  sentAt: Date;
}
