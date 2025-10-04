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
      include: { by: true }
    });
  }

  delete(id) {
    return this.model.delete({ where: { id: Number(id) } });
  }
}

module.exports = { ReviewRepository };
