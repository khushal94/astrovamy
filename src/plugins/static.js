// src/plugins/static.js
const path = require('path');
const fp   = require('fastify-plugin');

module.exports = fp(async function (fastify) {
  fastify.register(require('@fastify/static'), {
    root: path.join(process.cwd(), 'uploads'),
    prefix: '/uploads/',
  });
});
