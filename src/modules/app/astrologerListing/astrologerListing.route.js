const { getAstrologerListController, getAstrologerByIdController, filterList } = require('./astrologerListing.controller');

async function astrologerRoutes(fastify) {
  fastify.get('/astrologers', getAstrologerListController);
  fastify.get('/astrologer/:id', getAstrologerByIdController);

  fastify.get('/astrologer/filter-list', filterList);
}

module.exports = astrologerRoutes;
