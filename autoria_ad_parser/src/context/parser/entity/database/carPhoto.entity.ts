import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn
} from "typeorm";

import { Photo } from "../../interfaces/autoriaApiCarPhotos";
import { CarEntity } from "./car.entity";
import { VisitorAcceptor } from "./VisitorAcceptor";
import { Visitor } from "../site/Visitor";

@Entity({ name: "car_photo" })
export class CarPhotoEntity implements Photo, VisitorAcceptor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column("varchar", { nullable: true, length: 255 })
  url: string | null;

  @ManyToOne(
    type => CarEntity,
    car => car.photos
  )
  @JoinColumn()
  car: CarEntity;

  @Column()
  siteId: number;

  accept(visitor: Visitor) {
    visitor.visitEntity(this);
  }
}
