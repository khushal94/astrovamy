// src/app.js
const Fastify = require('fastify');
const autoload = require('@fastify/autoload');
const { join } = require('path');
const multipart = require('@fastify/multipart');
require('./config/prismaLogs');

function buildApp() {
  const app = Fastify({
    logger: true,
    ajv: { customOptions: { removeAdditional: 'all', coerceTypes: true } },
  });

  app.register(autoload, {
    dir: join(__dirname, 'plugins'),
  });

  app.register(autoload, {
    dir: join(__dirname, 'modules'),
    dirNameRoutePrefix: false,
    options: { prefix: '/api/v1' },
  });
  
  // app.register(multipart, {
  //   limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB max file size
  // });
  

  return app;
}

module.exports = { buildApp };
