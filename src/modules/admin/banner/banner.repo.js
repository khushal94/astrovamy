const { BaseRepository } = require('../../../shared/base.repository');

class BannerRepository extends BaseRepository {
  /**
   * @param {import('@prisma/client').PrismaClient} prisma
   */
  constructor(prisma) {
    super(prisma, 'banner'); // model name should match your Prisma schema
    this.prisma = prisma;
  }

  /**
   * Find all active banner entries
   */

  async findAll({ page = 1, limit = 10 }) {
    const skip = (Number(page) - 1) * Number(limit);

    const [data, total] = await Promise.all([
      this.model.findMany({
        skip,
        take: Number(limit),
        include: {
          addedByAdmin: { select: { id: true, name: true } },
          updatedByAdmin: { select: { id: true, name: true } }
        },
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

  /**
   * Find pooja by category
   * @param {string} category
   */
  findByCategory(category) {
    return this.model.findMany({
      where: { category },
    });
  }

  findById(id) {
    return this.model.findUnique({
      where: { id: Number(id) },
    });
  }

  findActive() {
    return this.model.findMany({
      where: { isActive: true },
    });
  }

  toggleStatus(id, isActive) {
    return this.model.update({
      where: { id: Number(id) },
      data: { isActive },
    });
  }


}

module.exports = { BannerRepository };
