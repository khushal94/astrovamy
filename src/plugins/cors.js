// src/plugins/cors.js
const fp = require('fastify-plugin');
module.exports = fp(async (fastify) => {
  fastify.register(require('@fastify/cors'), {
    origin: true, 
    methods: ['GET','POST','PUT','DELETE'],
  });
});
