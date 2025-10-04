// src/modules/blog/blog.service.js
const { BlogRepository } = require('./blog.repo');
const { AppError } = require('../../../shared/errors');
const { normalizeBooleanField } = require('../../../config/helper');

/** @param {import('@prisma/client').PrismaClient} prisma */
function makeBlogService(prisma) {
  const repo = new BlogRepository(prisma);

  function listPublished() {
    return repo.listPublished();
  }
  async function getBySlug(slug) {
    const blog = await repo.findBySlug(slug);
    if (!blog) throw new AppError(404, 'Blog not found');
    return blog;
  }

  async function getById(id) {
    const blog = await repo.findById(id);
    if (!blog) throw new AppError(404, 'Blog not found');
    return blog;
  }

  async function listAll({ page = 1, pageSize = 10 }) {
    return repo.findAll({ page, pageSize });
  }

  function create(payload) {

    normalizeBooleanField(payload, "isDraft");
    return repo.create(payload);
  }

  async function update(id, payload, actorId) {
    console.log(actorId, 'actorId---');
    normalizeBooleanField(payload, "isDraft");

    console.log(payload, 'payload');

    const updated = await repo.update(id, payload, actorId);
    if (!updated) throw new AppError(404, 'Blog not found');
    return updated;
  }

  async function remove(id) {
    const deleted = await repo.delete(id);
    if (!deleted) throw new AppError(404, 'Blog not found');
    return deleted;
  }
  function togglePublish(id, isPublished) {
    return repo.togglePublished(id, isPublished);
  }

  return {
    listPublished,
    getBySlug,
    listAll,
    create,
    update,
    remove,
    togglePublish,
    getById
  };
}

module.exports = { makeBlogService };
