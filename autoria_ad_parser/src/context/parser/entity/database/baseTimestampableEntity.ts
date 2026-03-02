import { Column, BeforeInsert, BeforeUpdate } from "typeorm";

export abstract class BaseTimestampableEntity {
  @Column("datetime", { name: "created_at" })
  protected createdAt: Date;

  @Column("datetime", { name: "updated_at" })
  protected updatedAt: Date;

  @BeforeInsert()
  setCreateTimeMarks() {
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  @BeforeUpdate()
  setUpdateTimeMarks() {
    this.updatedAt = new Date();
  }
}
