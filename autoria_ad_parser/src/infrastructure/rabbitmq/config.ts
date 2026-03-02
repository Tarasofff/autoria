import dotenv from "dotenv";
import path from "path";
dotenv.config({
  path: path.resolve("../environments/.env")
});
const env = process.env;

const rabbitMQConfig = {
  hostname: env.RABBITMQ_HOST || "arp_rabbitmq",
  port: Number(env.RABBITMQ_PORT) || 5672,
  username: env.RABBITMQ_DEFAULT_USER || "root",
  password: env.RABBITMQ_DEFAULT_PASS || "root"
};

export const getRabbitMQURI = () => {
  const { username, password, hostname, port } = rabbitMQConfig;

  return `amqp://${username}:${password}@${hostname}:${port}`;
};
