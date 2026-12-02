import dotenv from 'dotenv';

dotenv.config();

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 3000),
  mongoUri: process.env.MONGODB_URI,
  mongoTestUri: process.env.MONGODB_TEST_URI,
  mongoDnsServers: (process.env.MONGODB_DNS_SERVERS ?? '').split(',').map((server) => server.trim()).filter(Boolean),
  corsOrigins: (process.env.CORS_ORIGINS ?? 'http://localhost:5173').split(',').map((origin) => origin.trim()).filter(Boolean),
};

if (!Number.isInteger(env.port) || env.port < 1 || env.port > 65535) {
  throw new Error('PORT debe ser un entero entre 1 y 65535.');
}
