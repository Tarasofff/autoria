import { DataSourceOptions } from 'typeorm';

export type Ormconfig = DataSourceOptions & {
  cli?: {
    migrationsDir?: string;
  };
};

export interface Telegram {
  botToken: string;
  telegramApiUrl: string;
  botNickName: string;
}

export interface AppConfig {
  env: string;
  database: {
    connection: Ormconfig;
  };
  telegram: Telegram;
}
