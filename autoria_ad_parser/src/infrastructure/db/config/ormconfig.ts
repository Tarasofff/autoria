import { ConnectionOptions } from "typeorm";
import dotenv from "dotenv";
import path from "path";
dotenv.config({
  path: path.resolve("../environments/.env")
});

const env = process.env;

type OrmConfig = ConnectionOptions & {
  seeds?: (Function | string)[];
  factories?: (Function | string)[];
};

// Check typeORM documentation for more information.
const config: OrmConfig = {
  type: "mysql",
  host: env.MYSQL_HOST,
  port: parseInt(env.MYSQL_DB_PORT),
  username: env.MYSQL_USER,
  password: env.MYSQL_PASSWORD,
  database: env.MYSQL_DATABASE,
  entities: [
    "/app/arp_backend/dist/context/parser/entity/database/**/*.entity{.ts,.js}"
  ],

  // We are using migrations, synchronize should be set to false.
  synchronize: false,

  // Run migrations automatically,
  // you can disable this if you prefer running migration manually.
  migrationsRun: false,
  logging: false,
  logger: "file",
  supportBigNumbers: true,
  bigNumberStrings: false,
  // allow both start:prod and start:dev to use migrations
  // __dirname is either dist or src folder, meaning either
  // the compiled js in prod or the ts in dev
  migrations: ["/app/arp_backend/dist/infrastructure/db/migrations/*{.ts,.js}"],
  seeds: ["../**/*.seed.ts"],
  cli: {
    migrationsDir: "src/infrastructure/db/migrations"
  }
};

export = config;
