// src/modules/celebrity/celebrity.service.js
const { CelebrityRepository } = require('./celebrity.repo');
const { AppError }           = require('../../../shared/errors');

/** @param {import('@prisma/client').PrismaClient} prisma */
function makeCelebrityService(prisma) {
  const repo = new CelebrityRepository(prisma);

  function listActive() {
    return repo.listActive();
  }

  function listAdmin(qs) {
    return repo.paginate({}, qs);
  }

  function create(payload) {
    return repo.create(payload);
  }

  async function update(id, payload) {
    const updated = await repo.update(id, payload);
    if (!updated) throw new AppError(404, 'Celebrity not found');
    return updated;
  }

  async function remove(id) {
    const deleted = await repo.delete(id);
    if (!deleted) throw new AppError(404, 'Celebrity not found');
    return deleted;
  }

  async function toggleActive(id, isActive) {
    const updated = await repo.toggleActive(id, isActive);
    if (!updated) throw new AppError(404, 'Celebrity not found');
    return updated;
  }

  return {
    /* public */
    listActive,
    /* admin  */
    listAdmin,
    create,
    update,
    remove,
    toggleActive,
  };
}

module.exports = { makeCelebrityService };
