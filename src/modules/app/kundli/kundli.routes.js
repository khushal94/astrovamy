// src/modules/kundli/kundli.routes.js

const {
  createKundliSchema,
  getKundliSchema,
  updateKundliSchema,
  deleteKundliSchema,
  searchKundliSchema
} = require('./kundli.schema');

const {
  createKundliController,
  getKundlisByUserController,
  getKundliByIdController,
  updateKundliController,
  deleteKundliController
} = require('./kundli.controller');

module.exports = async function (fastify) {

  fastify.register(function (f) {
    f.addHook('preHandler', f.authenticate);

    f.post('/kundli/create', { schema: createKundliSchema }, createKundliController);
    f.get('/kundli/:id', { schema: getKundliSchema }, getKundliByIdController);
    f.get('/kundli/user/:userId', getKundlisByUserController); // Get all kundlis by user
    f.get('/kundli/search', { schema: searchKundliSchema }, async (req, reply) => {
      // If you have a search controller, add it here
      reply.send({ message: 'Search API not implemented yet' });
    });
    f.put('/kundli/:id', { schema: updateKundliSchema }, updateKundliController);
    f.delete('/kundli/:id', { schema: deleteKundliSchema }, deleteKundliController);
  });
  
};
