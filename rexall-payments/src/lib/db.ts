import mysql, { Pool, PoolOptions } from "mysql2/promise";

let pool: Pool | null = null;

const required = (value: string | undefined, key: string) => {
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
};

const buildConfig = (): PoolOptions => {
  const user = required(process.env.DB_USER, "DB_USER");
  const password = required(process.env.DB_PASSWORD, "DB_PASSWORD");
  const database = required(process.env.DB_NAME, "DB_NAME");

  const config: PoolOptions = {
    user,
    password,
    database,
    waitForConnections: true,
    connectionLimit: Number(process.env.DB_CONNECTION_LIMIT ?? 5),
    queueLimit: 0,
  };

  const host = process.env.DB_HOST;
  const connectionName = process.env.CLOUD_SQL_CONNECTION_NAME;

  if (host) {
    config.host = host;
    config.port = Number(process.env.DB_PORT ?? 3306);
  } else if (connectionName) {
    config.socketPath = `/cloudsql/${connectionName}`;
  } else {
    config.host = "127.0.0.1";
    config.port = Number(process.env.DB_PORT ?? 3306);
  }

  return config;
};

export const getPool = () => {
  if (!pool) {
    pool = mysql.createPool(buildConfig());
  }
  return pool;
};
