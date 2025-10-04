const { PagesRepository } = require('./pages.repo');
/** @param {import('@prisma/client').PrismaClient} prisma */

function makePageService(prisma) {
  const repo = new PagesRepository(prisma);

  return {
    createPage: (data, actorId) => repo.create(data, actorId),
    getAllPages: (filter) => repo.findAll(filter),
    getPageById: (id) => repo.findById(id),
    updatePage: (id, data, actorId) => repo.update(id, data, actorId),
    deletePage: (id, actorId) => repo.remove(id, actorId),
    togglePageStatus: (id) => repo.toggleStatus(id)
  };
}

module.exports = { makePageService };