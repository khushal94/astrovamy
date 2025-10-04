// src/plugins/rateLimit.js
const fp = require('fastify-plugin');
const rateLimit = require('@fastify/rate-limit');

module.exports = fp(async (fastify) => {
  fastify.register(rateLimit, {
    global: false,
    keyGenerator: (req) => {
      return req.headers['x-device-id'] || req.ip;
    }
  });
});
