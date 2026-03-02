import dotenv from 'dotenv';
import { AppConfig, Ormconfig } from 'src/libs/types';
import { getMetadataArgsStorage } from 'typeorm';
import path from 'path';
dotenv.config({
  path: path.resolve('../environments/.env'),
});

const env = process.env;

const externalOrmconfig: Ormconfig = {
  type: 'mysql',
  host: env.EXTERNAL_MYSQL_HOST,
  port: Number(env.EXTERNAL_MYSQL_DB_PORT),
  username: env.EXTERNAL_MYSQL_USER,
  password: env.EXTERNAL_MYSQL_PASSWORD,
  database: env.EXTERNAL_MYSQL_DATABASE,
  entities: getMetadataArgsStorage().tables.map((tbl) => tbl.target),

  // We are using migrations, synchronize should be set to false.
  synchronize: false,

  // Run migrations automatically,
  // you can disable this if you prefer running migration manually.
  migrationsRun: false,
  logging: false,
  logger: 'file',
  supportBigNumbers: true,
  bigNumberStrings: false,
  // allow both start:prod and start:dev to use migrations
  // __dirname is either dist or src folder, meaning either
  // the compiled js in prod or the ts in dev
  migrations: [],
  cli: {
    migrationsDir: 'src/infrastructure/db/migrations',
  },
};

const ormconfig: Ormconfig = {
  type: 'mysql' as const,
  host: env.MYSQL_HOST,
  port: parseInt(env.MYSQL_DB_PORT),
  username: env.MYSQL_USER,
  password: env.MYSQL_PASSWORD,
  database: env.MYSQL_DATABASE,
  entities: [`dist/database/entities/**/*.entity.js`],

  // We are using migrations, synchronize should be set to false.
  synchronize: false,

  // Run migrations automatically,
  // you can disable this if you prefer running migration manually.
  migrationsRun: false,
  logging: false,
  // logger: 'file',
  supportBigNumbers: true,
  bigNumberStrings: false,
  // allow both start:prod and start:dev to use migrations
  // __dirname is either dist or src folder, meaning either
  // the compiled js in prod or the ts in dev
  migrations: [],
  cli: {
    migrationsDir: 'src/infrastructure/db/migrations',
  },
};

export default (): AppConfig => ({
  env: env.ENV,
  database: {
    connection: ormconfig,
    // connection: externalOrmconfig,
  },
  telegram: {
    botToken: env.TELEGRAM_TOKEN,
    telegramApiUrl: env.TELEGRAM_API_URL,
    botNickName: env.TELEGRAM_CHAT_NAME,
  },
});
