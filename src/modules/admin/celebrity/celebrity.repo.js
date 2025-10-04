// src/modules/celebrity/celebrity.repo.js
const { BaseRepository } = require('../../../shared/base.repository');

class CelebrityRepository extends BaseRepository {
  /** @param {import('@prisma/client').PrismaClient} prisma */
  constructor(prisma) {
    super(prisma, 'celebrity');
  }

  listActive() {
    return this.findMany({ where: { isActive: true }, orderBy: { createdAt: 'desc' } });
  }

  toggleActive(id, isActive) {
    return this.update(id, { isActive });
  }

  async paginate(filter = {}, { page = 1, limit = 20, sort = 'desc' } = {}) {
    const skip = (page - 1) * limit;
    const total = await this.count(filter);
    const data = await this.findMany({
      where: filter,
      skip,
      take: limit,
      orderBy: { createdAt: sort },
      include: {
        addedByAdmin: { select: { id: true, name: true } },
        updatedByAdmin: { select: { id: true, name: true } }
      }
    });
    return { total, page, limit, data };
  }
}

module.exports = { CelebrityRepository };
