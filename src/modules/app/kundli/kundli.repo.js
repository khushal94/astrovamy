const { BaseRepository } = require('../../../shared/base.repository');

class KundliRepository extends BaseRepository {
  /**
   * @param {import('@prisma/client').PrismaClient} prisma
   */
  constructor(prisma) {

    console.log(Object.keys(prisma));

    super(prisma, 'kundliChart'); // Table name in Prisma schema
    this.prisma = prisma;
  }

  // Find Kundli by userId
  findByUserId(userId) {
    console.log('Finding Kundli by userId:', userId);
    return this.model.findMany({
      where: { userId: Number(userId) },
      orderBy: { createdAt: 'desc' }
    });
  }


  // Find Kundli by ID and UserId (for security check)
  findByIdAndUser(id, userId) {
    return this.model.findFirst({
      where: { id, userId }
    });
  }

  // Delete Kundli by ID and UserId
  deleteByIdAndUser(id, userId) {
    return this.model.deleteMany({
      where: { id, userId }
    });
  }
}

module.exports = { KundliRepository };
