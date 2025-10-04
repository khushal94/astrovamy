// src/plugins/errorHandler.js
const fp   = require('fastify-plugin');
const { fail } = require('../shared/responses');

module.exports = fp(function (fastify, opts, done) {
  fastify.setErrorHandler((error, request, reply) => {
    if (error.validation) {
      return reply.code(422).send(fail(error.message));
    }
    fastify.log.error(error);
    reply.code(error.statusCode || 500).send(fail(error.message || 'Internal error'));
  });
  done();
});
