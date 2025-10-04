// src/plugins/jwt.js
const fp         = require('fastify-plugin');
const fastifyJwt = require('@fastify/jwt');
const { env }    = require('../config/env');

module.exports = fp(async (fastify) => {
  fastify.register(fastifyJwt, {
    secret: env.JWT_SECRET,
    sign:   { expiresIn: '7d' },
  });

  fastify.decorate('authenticate', async (request, reply) => {
    console.log('yes going inside auth');
    try {
      await request.jwtVerify();
    } catch (err) {
      reply.code(401).send({ success: false, message: 'Unauthorized' });
    }
  });
}, { name: 'jwt' });
