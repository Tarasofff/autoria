export interface AppConfig {
  env: string;
  telegram: {
    botToken: string;
    telegramApiUrl: string;
    botNickName: string;
  };
  proxy: {
    port: number;
    host: string;
    username: string;
    password: string;
  };
}
