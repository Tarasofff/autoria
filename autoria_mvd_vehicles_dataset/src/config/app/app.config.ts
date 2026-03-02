import dotenv from 'dotenv';
import path from 'path';
dotenv.config({
  path: path.resolve('../environments/.env'),
});

const env = process.env;

const ormconfig = {
  type: 'mysql' as const,
  host: env.VEHICLES_DATASET_MYSQL_HOST,
  port: parseInt(env.VEHICLES_DATASET_MYSQL_DB_PORT),
  username: env.VEHICLES_DATASET_MYSQL_USER,
  password: env.VEHICLES_DATASET_MYSQL_PASSWORD,
  database: env.VEHICLES_DATASET_MYSQL_DATABASE,
  entities: [`dist/database/entities/**/*.entity.js`],
  synchronize: false,
  migrations: ['dist/database/migrations/*.js'],
  connectionLimit: 100000,
};

export default () => ({
  database: {
    connection: ormconfig,
  },
  telegram: {
    botToken: env.TELEGRAM_TOKEN,
    telegramApiUrl: env.TELEGRAM_API_URL,
    botNickName: env.TELEGRAM_CHAT_NAME,
  },
});
