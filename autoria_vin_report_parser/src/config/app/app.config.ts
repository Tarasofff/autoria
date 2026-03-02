import dotenv from 'dotenv';
import { AppConfig } from 'src/libs/types';
import path from 'path';
dotenv.config({
  path: path.resolve('../environments/.env'),
});

const env = process.env;

export default (): AppConfig => ({
  env: env.ENV,
  telegram: {
    botToken: env.TELEGRAM_TOKEN,
    telegramApiUrl: env.TELEGRAM_API_URL,
    botNickName: env.TELEGRAM_CHAT_NAME,
  },
  proxy: {
    host: env.PROXY_HOST,
    port: parseInt(env.PROXY_PORT),
    username: env.PROXY_USERNAME,
    password: env.PROXY_PASSWORD,
  },
});
