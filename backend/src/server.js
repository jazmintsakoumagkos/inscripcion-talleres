import { app } from './app.js';
import { connectDatabase, disconnectDatabase } from './config/database.js';
import { env } from './config/env.js';

try {
  await connectDatabase(env.mongoUri);
} catch {
  console.error('No se pudo conectar a MongoDB; revisa la configuración de MONGODB_URI.');
  process.exit(1);
}
const server = app.listen(env.port, () => {
  console.log(`API escuchando en el puerto ${env.port}.`);
});

async function shutdown() {
  server.close(async () => {
    await disconnectDatabase();
    process.exit(0);
  });
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
