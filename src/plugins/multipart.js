// src/plugins/multipart.js

const fp = require('fastify-plugin');

module.exports = fp(async function (fastify) {
  fastify.register(require('@fastify/multipart'), {
    limits: { fileSize: 5 * 1024 * 1024 },   // 5 MB
    attachFieldsToBody: false               
  });
});
