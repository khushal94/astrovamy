// src/modules/app/kundli/kundli.service.js
const { AppError } = require('../../../shared/errors');
const { KundliRepository } = require('./kundli.repo');

/**
 * @param {import('@prisma/client').PrismaClient} prisma
 */
function makeKundliService(prisma) {
  const repo = new KundliRepository(prisma);

  /**
   * Create a new Kundli
   * @param {Object} data
   */
  async function createKundli(data) {
    console.log('Creating Kundli:', data);
    if (!data.userId) {
      throw new AppError(400, 'User ID is required');
    }

    return await repo.create(data);
  }

  /**
   * Get all Kundlis for a user
   * @param {number} userId
   */
  async function getKundlisByUser(userId) {
    if (!userId) throw new AppError(400, 'User ID is required');

    return await repo.findByUserId(userId);
  }

  /**
   * Get a single Kundli by ID
   * @param {number} id
   */
  async function getKundliById(id) {
    const kundli = await repo.findById(id);
    if (!kundli) throw new AppError(404, 'Kundli not found');

    return kundli;
  }

  /**
   * Update Kundli by ID
   * @param {number} id
   * @param {Object} data
   */
  async function updateKundli(id, data) {
    const kundli = await repo.findById(id);
    if (!kundli) throw new AppError(404, 'Kundli not found');

    return await repo.update(id, data);
  }

  /**
   * Delete Kundli by ID
   * @param {number} id
   */
  async function deleteKundli(id) {
    const kundli = await repo.findById(id);
    if (!kundli) throw new AppError(404, 'Kundli not found');

    return await repo.delete(id);
  }

  /**
   * Search Kundli by name or pob
   * @param {string} keyword
   */
  async function searchKundli(keyword) {
    if (!keyword) throw new AppError(400, 'Search keyword is required');

    return await repo.search(keyword);
  }

  return {
    createKundli,
    getKundlisByUser,
    getKundliById,
    updateKundli,
    deleteKundli,
    searchKundli
  };
}

module.exports = {
  makeKundliService
};
