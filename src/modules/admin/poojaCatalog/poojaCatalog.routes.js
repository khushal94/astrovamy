const {
  createPoojaCatalogController,
  getAllPoojaCatalogController,
  updatePoojaCatalogController,
  deletePoojaCatalogController
} = require('./poojaCatalog.controller');

module.exports = async function (fastify) {
  // Create Pooja Catalog (with file upload)
  fastify.post('/pooja-catalog', createPoojaCatalogController);

  // Get All Pooja Catalogs
  fastify.get('/pooja-catalog', getAllPoojaCatalogController);

  // Update Pooja Catalog
  fastify.put('/pooja-catalog/:id', updatePoojaCatalogController);

  // Delete Pooja Catalog
  fastify.delete('/pooja-catalog/:id', deletePoojaCatalogController);
};
