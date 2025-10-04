const { BaseRepository } = require('../../../shared/base.repository');

class CategoryRepository extends BaseRepository {
  /**
   * @param {import('@prisma/client').PrismaClient} prisma
   */
  constructor(prisma) {

    super(prisma, 'category'); // Table name in Prisma schema
    this.prisma = prisma;
  }


  async findAll({ page = 1, limit = 10 }) {
    const skip = (Number(page) - 1) * Number(limit);

    const [data, total] = await Promise.all([
      this.prisma.category.findMany({
        skip,
        take: Number(limit),
        include: {
          addedByAdmin: { select: { id: true, name: true } },
          updatedByAdmin: { select: { id: true, name: true } }
        },
         where: { isDeleted: false }
      }),
      this.prisma.category.count({ where: { isDeleted: false } })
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
    return this.prisma.category.findUnique({
      where: { id: Number(id) },
    });
  }

  // create(data) {
  //   return this.prisma.category.create({ data });
  // }

  // update(id, data) {
  //   console.log(id, 'id');
  //   return this.prisma.category.update({
  //     where: { id: Number(id) },
  //     data,
  //   });
  // }

  // delete(id) {
  //   return this.prisma.category.delete({
  //     where: { id: Number(id) },
  //   });
  // }

}

module.exports = { CategoryRepository };