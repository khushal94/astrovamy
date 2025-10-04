// src/modules/celebrity/celebrity.routes.js
const {
  listCelebs,
  listCelebsAdmin,
  createCeleb,
  updateCeleb,
  removeCeleb,
  toggleCeleb,
} = require('./celebrity.controller');

const { listQuery, toggleBody } = require('./celebrity.schema');
const { fail } = require('../../../shared/responses');

module.exports = async function (fastify) {
  const { authenticate } = fastify;

  fastify.get('/celebrities', listCelebs);

  fastify.register(
    async function (admin) {
      // admin.addHook('preHandler', authenticate);
      // admin.addHook('preHandler', async (req, reply) => {
      //   if (req.user.role !== 'admin') return reply.code(403).send(fail('Forbidden'));
      // });

      admin.get('/admin/celebrities', { schema: { querystring: listQuery } }, listCelebsAdmin);

      admin.post('/celebrities', {
        consumes: ['multipart/form-data'],
      }, createCeleb);

      admin.put('/celebrities/:id', {
        consumes: ['multipart/form-data'],
      }, updateCeleb);

      admin.delete('/celebrities/:id', removeCeleb);

      admin.put('/celebrities/:id/toggle', { schema: toggleBody }, toggleCeleb);
    },

  );
};
