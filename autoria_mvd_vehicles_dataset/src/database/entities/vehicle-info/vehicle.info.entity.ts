import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  Index,
  CreateDateColumn,
  UpdateDateColumn,
  BeforeInsert,
  BeforeUpdate,
} from 'typeorm';
import { Dataset } from '../dataset/dataset.entity';
import moment from 'moment';

@Entity('vehicle_info')
@Index(['operationCode', 'dateReg', 'brand', 'model', 'plateNumber'], { unique: true })
export class VehicleInfo {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @Column({ type: 'varchar', nullable: true })
  person: string;

  @Column({ type: 'varchar', nullable: true, name: 'reg_addr_koatuu' })
  regAddrKoatuu: string;

  @Column({ type: 'varchar', nullable: false, default: '', name: 'operation_code' })
  operationCode: string;

  @Column({ type: 'varchar', nullable: true, name: 'operation_name' })
  operationName: string;

  @Column({ type: 'varchar', nullable: false, default: '', name: 'date_reg' })
  dateReg: string;

  @Column({ type: 'varchar', nullable: true, name: 'department_code' })
  departmentCode: string;

  @Column({ type: 'varchar', nullable: true })
  department: string;

  @Column({ type: 'varchar', nullable: false, default: '' })
  brand: string;

  @Column({ type: 'varchar', nullable: false, default: '' })
  model: string;

  @Column({ type: 'varchar', nullable: true })
  vin: string;

  @Column({ type: 'varchar', nullable: true, name: 'make_year' })
  makeYear: string;

  @Column({ type: 'varchar', nullable: true })
  color: string;

  @Column({ type: 'varchar', nullable: true })
  kind: string;

  @Column({ type: 'varchar', nullable: true })
  body: string;

  @Column({ type: 'varchar', nullable: true })
  purpose: string;

  @Column({ type: 'varchar', nullable: true })
  fuel: string;

  @Column({ type: 'varchar', nullable: true })
  capacity: string;

  @Column({ type: 'varchar', nullable: true, name: 'own_weight' })
  ownWeight: string;

  @Column({ type: 'varchar', nullable: true, name: 'total_weight' })
  totalWeight: string;

  @Column({ type: 'varchar', nullable: false, default: '', name: 'plate_number', comment: 'latin or cyrillic string' })
  plateNumber: string;

  @ManyToOne(() => Dataset, (dataset) => dataset.vehicles, { onDelete: 'CASCADE', nullable: false })
  @JoinColumn({ name: 'dataset_id' })
  dataset: Dataset;

  @BeforeInsert()
  insertCreated() {
    this.created_at = new Date(moment().format());
    this.updated_at = new Date(moment().format());
  }

  @BeforeUpdate()
  insertUpdated() {
    this.updated_at = new Date(moment().format());
  }
}
