const { BaseRepository } = require('../../../shared/base.repository');

class SettingsRepository extends BaseRepository {
  /**
   * @param {import('@prisma/client').PrismaClient} prisma
   */
  constructor(prisma) {

    console.log(Object.keys(prisma));

    super(prisma, 'setting'); // Table name in Prisma schema
    this.prisma = prisma;
  }


    findAll() {
        return this.prisma.setting.findMany();
    }

    findById(id) {
        return this.prisma.setting.findUnique({
            where: { id: Number(id) }
        });
    }

       findByName(name) {
        return this.prisma.setting.findUnique({
            where: { name }
        });
    }


}

module.exports = { SettingsRepository };
