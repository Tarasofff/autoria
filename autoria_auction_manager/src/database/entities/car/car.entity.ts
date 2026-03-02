import { Entity, Column, PrimaryGeneratedColumn, Index } from 'typeorm';

@Entity({ name: 'car' })
export class CarEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('int', { unique: true })
  siteId: number;

  @Column()
  statusId: number;

  @Column('varchar', { length: 40, nullable: true })
  @Index()
  vin: string | null;

  @Column('varchar', { length: 40, nullable: true })
  @Index()
  hiddenVin: string | null;

  @Column()
  userSiteId: string;

  @Column('int', { nullable: true })
  EUR: number | null;

  @Column('int', { nullable: true })
  UAH: number | null;

  @Column('int', { nullable: true })
  USD: number | null;

  @Column('datetime')
  addDate: Date;

  @Column('datetime', { nullable: true })
  updateDate: Date | null;

  @Column('datetime', { nullable: true })
  expireDate: Date | null;

  @Column('datetime', { nullable: true })
  soldDate: Date | null;

  @Column('varchar', { length: 2048, nullable: true })
  description: string | null;

  @Column('varchar', { length: 4096, nullable: true })
  additionalDescription: string | null;

  @Column('varchar', { length: 40, nullable: true })
  driveName: string | null;

  @Column('varchar', { length: 40, nullable: true })
  fuelName: string | null;

  @Column('varchar', { length: 100, nullable: true })
  gearboxName: string | null;

  @Column('varchar', { length: 40, nullable: true })
  @Index()
  importedFrom: string | null;

  @Column('boolean', { default: true })
  isActive: boolean;

  @Column('boolean', { default: false })
  isSold: boolean;

  @Column('varchar', { length: 255, nullable: true })
  linkToView: string | null;

  @Column('varchar', { length: 100, nullable: true })
  @Index()
  markName: string | null;

  @Column('varchar', { length: 100, nullable: true })
  @Index()
  modelName: string | null;

  @Column('varchar', { length: 100, nullable: true })
  race: string | null;

  @Column('int', { nullable: true })
  raceInt: number | null;

  @Column('varchar', { length: 100, nullable: true })
  title: string | null;

  @Column('varchar', { length: 10, nullable: true })
  plateNumber: string | null;

  @Column('int', { nullable: true })
  @Index()
  year: number | null;

  @Column('varchar', { length: 40, nullable: true })
  vinCheckStatus: string | null;

  @Column('boolean', { default: null, nullable: true })
  isCopart: boolean | null;

  @Column('boolean', { default: null, nullable: true })
  isIaai: boolean | null;

  @Column('datetime', { name: 'created_at' })
  createdAt: Date;

  @Column('datetime', { name: 'updated_at' })
  updatedAt: Date;
}
