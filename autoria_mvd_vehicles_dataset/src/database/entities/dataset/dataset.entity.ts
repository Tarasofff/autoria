import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  OneToMany,
  BeforeInsert,
  BeforeUpdate,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { VehicleInfo } from '../vehicle-info/vehicle.info.entity';
import moment from 'moment';

@Entity('dataset')
export class Dataset {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @Column({ type: 'varchar', nullable: false, unique: true })
  name: string;

  @Column({ type: 'varchar', nullable: false })
  path: string;

  @Column({ type: 'int', name: 'initial_count_of_records_in_file', default: 0 })
  initialCountOfRecordsInFile: number;

  @Column({ type: 'tinyint', name: 'is_uploaded', nullable: false, default: 0 })
  isUploaded: number;

  @OneToMany(() => VehicleInfo, (vehicles) => vehicles.dataset)
  vehicles: VehicleInfo[];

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
