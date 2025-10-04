// src/modules/skillSetting/skillSetting.service.js
const { SkillSettingRepository } = require('./skills.repo');

/**
 * @param {import('@prisma/client').PrismaClient} prisma
 */


function makeSkillSettingService(prisma) {
  const repo = new SkillSettingRepository(prisma);

  return {
    async create(data) {
      return repo.create(data);
    },

    getAll({ page = 1, pageSize = 10 } = {}) {
      const skip = (page - 1) * pageSize;
      const take = pageSize;
      return repo.findAll({ skip, take });
    },

    async getById(id) {
      return repo.findById(Number(id));
    },

    async getByType(type) {
      return repo.findByType(type);
    },

    async getActive() {
      return repo.findActive();
    },

    async update(id, data) {
      return repo.update(Number(id), data);
    },

    async delete(id) {
      return repo.update(Number(id), { isDeleted: true });
    },

    async toggleStatus(id, isActive) {
      return repo.toggleStatus(Number(id), isActive);
    }
  };
}

module.exports = { makeSkillSettingService };




