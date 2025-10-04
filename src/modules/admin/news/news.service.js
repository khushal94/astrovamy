const { normalizeBooleanField } = require('../../../config/helper');
const { NewsRepository } = require('./news.repo');

function makeNewsService(prisma) {
  const repo = new NewsRepository(prisma);

  return {
    getAll({ page = 1, pageSize = 10 } = {}) {
      const skip = (page - 1) * pageSize;
      const take = pageSize;
      return repo.findAll({ skip, take });
    },
    getById: (id) => repo.findById(id),
    create: (data, actorId) => repo.create(data, actorId),
    update(id, data, actorId) {
      if (data?.isActive) {
        normalizeBooleanField(data, "isActive");
      }

      return repo.update(id, data, actorId)

    },
    delete: (id) => repo.delete(id),

    async toggleNewsStatus(id) {
      const news = await repo.findById(id);
      if (!news) {
        throw new Error("News not found");
      }

      const updated = await repo.updateIsActive(id, !news.isActive);
      return updated;
    }

  };
}

module.exports = { makeNewsService };