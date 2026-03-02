import dotenv from "dotenv";
import * as tunnel from "tunnel";
import path from "path";
dotenv.config({
  path: path.resolve("../environments/.env")
});

const env = process.env;

const config = {
  host: env.PROXY_HOST,
  port: parseInt(env.PROXY_PORT),
  proxyAuth: `${env.PROXY_USERNAME}:${env.PROXY_PASSWORD}`
};

const agent = tunnel.httpsOverHttp({
  proxy: config,
  rejectUnauthorized: false
});

export default agent;
