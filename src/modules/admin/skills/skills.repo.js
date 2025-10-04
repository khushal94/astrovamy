// src/modules/skillSetting/skillSetting.repo.js
const { BaseRepository } = require('../../../shared/base.repository');

class SkillSettingRepository extends BaseRepository {
  /**
   * @param {import('@prisma/client').PrismaClient} prisma
   */
  constructor(prisma) {
    super(prisma, 'skillSetting');
    this.prisma = prisma;
  }

  create(data) {
    return this.model.create({ data });
  }

  async findAll({ page = 1, limit = 10 }) {
    const skip = (Number(page) - 1) * Number(limit);

    const [data, total] = await Promise.all([
      this.model.findMany({
        skip,
        take: Number(limit),
        where: { isDeleted: false },
        include: {
          addedByAdmin: { select: { id: true, name: true } },
          updatedByAdmin: { select: { id: true, name: true } }
        },
      }),
       this.model.count({
            where: { isDeleted: false }
        })
    ]);

    return {
      data,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      }
    };
  }

  findById(id) {
    return this.model.findUnique({
      where: { id: Number(id) },
    });
  }

  findByType(type) {
    return this.model.findMany({
      where: { type },
    });
  }

  findActive() {
    return this.model.findMany({
      where: { isActive: true },
    });
  }

  update(id, data) {
    return this.model.update({
      where: { id: Number(id) },
      data,
    });
  }

  toggleStatus(id, isActive) {
    return this.model.update({
      where: { id: Number(id) },
      data: { isActive },
    });
  }

  delete(id) {
    return this.model.delete({
      where: { id: Number(id) },
    });
  }

  toggleStatus(id, isActive) {
    return this.model.update({
      where: { id: Number(id) },
      data: { isActive }
    });
  }
}

module.exports = { SkillSettingRepository };
