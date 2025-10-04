// src/modules/giftSetting/giftSetting.service.js
const { GiftSettingRepository } = require('./gift.repo');

/**
 * @param {import('@prisma/client').PrismaClient} prisma
 */
function makeGiftSettingService(prisma) {
  const repo = new GiftSettingRepository(prisma);

  return {
    async create(data) {
      return repo.create(data);
    },

    async findAll({ page = 1, pageSize = 10 }) {
      return repo.findAll({ page, pageSize });
    },

    async findById(id) {
      return repo.findById(id);
    },

    async findActive() {
      return repo.findActive();
    },

    async update(id, data) {
      return repo.update(id, data);
    },

    async toggleStatus(id, isActive) {
      return repo.toggleStatus(id, isActive);
    },

    async delete(id) {
      return repo.update(id, { isDeleted: true });
    },

    async getByName(name) {
      return repo.getByName(name);
    },
  };
}

module.exports = { makeGiftSettingService };
