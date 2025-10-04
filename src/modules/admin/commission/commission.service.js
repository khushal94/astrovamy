const { CommissionRepository } = require('./commission.repo');
const { AppError } = require('../../../shared/errors');

/** @param {import('@prisma/client').PrismaClient} prisma */
function makeCommissionSettingService(prisma) {
    const repo = new CommissionRepository(prisma);

  async function listAll({ page = 1, pageSize = 10 }) {
    return repo.findAll({ page, pageSize });
  }

    async function getById(id) {
        const item = await repo.findById(id);
        if (!item) return { status: false, data: null };
        return { status: true, data: item };
    }

    async function create(payload) {
        // Check if a record already exists with the same type and astrologerId
        const userId = payload.addedBy;
        const exists = await repo.findByTypeAndAstrologerId(payload.type, payload.astrologerId);
        if (exists) {
            return { status: false, data: null, message: "CommissionSetting already exists for this astrologer and type." };
        }
        const data = await repo.create(payload, userId);
        return { status: !!data, data };
    }
    async function update(id, payload) {
        const updated = await repo.update(id, payload);
        if (!updated) return { status: false, data: null };
        return { status: true, data: updated };
    }

    async function remove(id) {
        const deleted = await repo.delete(id);
        if (!deleted) return { status: false, data: null };
        return { status: true, data: deleted };
    }

    return {
        listAll,
        getById,
        create,
        update,
        remove,
    };
}

module.exports = { makeCommissionSettingService };