import { CommonModule } from './common/common.module';
import { CarModule } from './car/car.module';
import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import appConfig from 'src/config/app/app.config';
import { TypeOrmModule } from '@nestjs/typeorm';
// import { EXTERNAL_DB_CONNECTION_NAME } from './car/constants/constants';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    TypeOrmModule.forRoot({ ...appConfig().database.connection, autoLoadEntities: true }),
    // TypeOrmModule.forRoot({
    //   ...appConfig().database.connection,
    //   name: EXTERNAL_DB_CONNECTION_NAME,
    //   autoLoadEntities: true,
    //   retryAttempts: 50,
    // }),
    CommonModule,
    CarModule,
  ],
  exports: [CommonModule, CarModule, ScheduleModule],
})
export class AppModule {}
