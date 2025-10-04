const { PoojaCatalogRepository } = require('./poojaCatalog.repo');
const { AppError } = require('../../../shared/errors');

/**
 * @param {import('@prisma/client').PrismaClient} prisma
 */
function makePoojaCatalogService(prisma) {
  const repo = new PoojaCatalogRepository(prisma);

  async function createPooja(dto) {
    return repo.create(dto);
  }

  async function getAllPoojas() {
    return repo.findAll();
  }

  async function getActivePoojas() {
    return repo.findActive();
  }

  async function getPoojasByCategory(category) {
    return repo.findByCategory(category);
  }

  async function updatePooja(id, dto) {
    const pooja = await repo.findById(id);
    if (!pooja) throw new AppError(404, 'Pooja not found');
    return repo.update(id, dto);
  }

  async function deletePooja(id) {
    const pooja = await repo.findById(id);
    if (!pooja) throw new AppError(404, 'Pooja not found');
    return repo.delete(id);
  }

  return {
    createPooja,
    getAllPoojas,
    getActivePoojas,
    getPoojasByCategory,
    updatePooja,
    deletePooja,
  };
}

module.exports = { makePoojaCatalogService };
