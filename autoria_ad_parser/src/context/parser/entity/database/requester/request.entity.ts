import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "request" })
export class RequestEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column("datetime")
  sentAt: Date;

  @Column("varchar", { nullable: true })
  url: string | null;
}
