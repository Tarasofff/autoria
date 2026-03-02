import { Entity, Column } from "typeorm";

@Entity({ name: "unit_in_process" })
export class UnitInProcessEntity {
  @Column("int", { primary: true })
  siteId: number;
}
