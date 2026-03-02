import { Entity, Column, BeforeInsert } from "typeorm";

@Entity({ name: "unit_in_reprocess" })
export class UnitInReprocessEntity {
  @Column("int", { primary: true })
  siteId: number;

  @Column("datetime")
  createdAt: Date;

  @BeforeInsert()
  setCreateTimeMarks() {
    this.createdAt = new Date();
  }
}
