const { BaseRepository } = require('../../../shared/base.repository');

class ReviewRepository extends BaseRepository {
  /**
   * @param {import('@prisma/client').PrismaClient} prisma
   */
  constructor(prisma) {

    console.log(Object.keys(prisma));

    super(prisma, 'review'); // Table name in Prisma schema
    this.prisma = prisma;
  }

  create(data) {
    return this.model.create({ data });
  }

  findAll(filter = {}) {
    return this.model.findMany({
      where: filter,
      orderBy: { createdAt: 'desc' },
      include: { by: true } // include user who wrote the review
    });
  }

findById(id) {
  return this.model.findUnique({
    where: { id: Number(id) },
    include: {
      by: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
          avatarUrl:true
        },
      },
      astrologer: {
        select: {
          id: true,
          firstName: true,
          lastName: true,
        },
      },
    },
  });
}

async delete(id) {
  const review = await this.model.findUnique({
    where: { id: Number(id) },
  });

  if (!review) {
    return null; // return null if not found
  }

  return this.model.delete({
    where: { id: Number(id) },
  });
}



  async findAll({ page = 1, limit = 10 }) {
    const skip = ( Number(page) - 1) * Number(limit);

    const [data, total] = await Promise.all([
      this.model.findMany({
        skip,
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
        include: {
          by: { select: { id: true, firstName: true, lastName: true, avatarUrl:true } },
          astrologer: { select: { id: true, firstName: true, lastName: true } }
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



}

module.exports = { ReviewRepository };
