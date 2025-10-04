// src/modules/skillSetting/skillSetting.repo.js
const { BaseRepository } = require('../../../shared/base.repository');

class StoriesRepository extends BaseRepository {
  /**
   * @param {import('@prisma/client').PrismaClient} prisma
   */
  constructor(prisma) {
    super(prisma, 'story');
    this.prisma = prisma;
  }



  async findAll({ page = 1, limit = 10 }) {
    const skip = (Number(page) - 1) * Number(limit);

    const [data, total] = await Promise.all([
      this.model.findMany({
        skip,
        take: Number(limit),
        include: {
          astrologer: {
            select: { id: true, firstName: true, lastName: true, avatarUrl: true } // include reviewer details
          }
        }
      }),
      this.model.count()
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

  async findById(id) {
    return await this.model.findUnique({
      where: { id: Number(id) }
    });
  }


}

module.exports = { StoriesRepository };
