class PoojaCatalogRepository {
  /**
   * @param {import('@prisma/client').PrismaClient} prisma
   */
  constructor(prisma) {
    this.prisma = prisma;
  }

  async create(data) {
    return this.prisma.poojaCatalog.create({ data });
  }

  async findAll() {
    return this.prisma.poojaCatalog.findMany();
  }

  async findById(id) {
    return this.prisma.poojaCatalog.findUnique({
      where: { id: Number(id) }
    });
  }

  async update(id, data) {
    return this.prisma.poojaCatalog.update({
      where: { id: Number(id) },
      data
    });
  }

  async delete(id) {
    return this.prisma.poojaCatalog.delete({
      where: { id: Number(id) }
    });
  }
}

module.exports = { PoojaCatalogRepository };
