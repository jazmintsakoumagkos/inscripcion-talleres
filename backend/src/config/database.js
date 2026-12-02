import mongoose from 'mongoose';
import dns from 'node:dns';
import { Resolver } from 'node:dns/promises';
import { env } from './env.js';

function mongoDnsOptions(servers) {
  if (servers.length === 0) return {};

  const resolver = new Resolver();
  resolver.setServers(servers);
  dns.setServers(servers);

  const lookup = (hostname, options, callback) => {
    const resolve = options?.family === 6 ? resolver.resolve6(hostname) : resolver.resolve4(hostname);
    resolve.then((addresses) => {
      const family = options?.family === 6 ? 6 : 4;
      const results = addresses.map((address) => ({ address, family }));
      if (options?.all) callback(null, results);
      else callback(null, results[0]?.address, family);
    }).catch((error) => {
      if (error.code !== 'ENODATA' || options?.family) return callback(error);
      resolver.resolve6(hostname).then((addresses) => {
        const results = addresses.map((address) => ({ address, family: 6 }));
        if (options?.all) callback(null, results);
        else callback(null, results[0]?.address, 6);
      }).catch(callback);
    });
  };

  return { lookup };
}

export async function connectDatabase(uri) {
  if (!uri) throw new Error('Falta configurar MONGODB_URI.');
  await mongoose.connect(uri, mongoDnsOptions(env.mongoDnsServers));
}

export async function disconnectDatabase() {
  await mongoose.disconnect();
}
