const { CategoryRepository } = require('./category.repo');

/**
 * @param {import('@prisma/client').PrismaClient} prisma
 */
function makeCategoryService(prisma) {
  const categoryRepo = new CategoryRepository(prisma);


    async function getAll({ page = 1, pageSize = 10 }) {
      return categoryRepo.findAll({ page, limit: pageSize });
    }

  function updateCategoryStatus(id, isActive) {
    return categoryRepo.update(id, { isActive });
  }

  async function paginate(filter = {}, { page = 1, limit = 10, sort = 'desc' } = {}) {
    const skip = (page - 1) * limit;
    const total = await categoryRepo.count(filter);
    const data = await categoryRepo.findAll({
      where: filter,
      skip,
      take: limit,
      orderBy: { createdAt: sort }
    });
    return { total, page, limit, data };
  }

  function create(data, actorId) {
    console.log('actorId category:', actorId);
    return categoryRepo.create(data, actorId);
  }

  function update(id, data, actorId) {
    return categoryRepo.update(id, data, actorId);
  }

   function deleteCategory(id, actorId) {
      return categoryRepo.update(id, { isDeleted: true }, actorId);
    }

  function getById(id) {
    return categoryRepo.findById(id);
  }

  return {
    getAll,
    updateCategoryStatus,
    paginate,
    create,
    update,
    deleteCategory,
    getById
  };
}

module.exports = { makeCategoryService };