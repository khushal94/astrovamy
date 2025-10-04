const { BaseRepository } = require('../../../shared/base.repository');

class NewsRepository extends BaseRepository {
  constructor(prisma) {
    super(prisma, 'news');
  }



  async findAll({ page = 1, limit = 10 }) {
    const skip = (Number(page) - 1) * Number(limit);

    const [data, total] = await Promise.all([
      this.prisma.news.findMany({
        skip,
        take: Number(limit),
        include: {
          addedByAdmin: { select: { id: true, name: true } },
          updatedByAdmin: { select: { id: true, name: true } }
        },
      }),
      this.prisma.news.count()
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
      where: { id: +id }, include: {
        addedByAdmin: { select: { id: true, name: true } },
        updatedByAdmin: { select: { id: true, name: true } }
      }
    });
  }

  updateIsActive(id, isActive) {
    return this.model.update({
      where: { id: +id },
      data: { isActive },
      select: { id: true, isActive: true }
    });
  }


}

module.exports = { NewsRepository };