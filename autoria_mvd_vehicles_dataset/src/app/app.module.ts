import { CommonModule } from './common/common.module';
import { DatasetModule } from './dataset/dataset.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import appConfig from 'src/config/app/app.config';
import { Module } from '@nestjs/common';

@Module({
  imports: [
    CommonModule,
    DatasetModule,
    ConfigModule.forRoot({ isGlobal: true, load: [appConfig], expandVariables: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        ...configService.get('database').connection,
        autoLoadEntities: true,
      }),
      inject: [ConfigService],
    }),
  ],
  exports: [ConfigModule, DatasetModule, CommonModule],
})
export class AppModule {}
