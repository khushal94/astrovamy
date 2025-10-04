const { BaseRepository } = require('../../shared/base.repository');

class AdminRepository extends BaseRepository {
  /**
   * @param {import('@prisma/client').PrismaClient} prisma
   */
  constructor(prisma) {
    super(prisma, 'admin');
    this.prisma = prisma;
  }

  findByPhone(phone) {
    return this.model.findFirst({ where: { phone } });
  }

  findByEmail(email) {
    return this.model.findFirst({ where: { email } });
  }

  updateLastLogin(id) {
    return this.update(id, { lastLogin: new Date() });
  }

  updateProfile(id, payload) {
    return this.update(id, payload);
  }

  findById(id) {
    return this.model.findUnique({
      where: { id }
    });
  }

  updatePassword(id, passwordHash) {
    return this.model.update({
      where: { id },
      data: { passwordHash }
    });
  }

  async listAdmins(page = 1, limit = 10) {
    const skip = (Number(page) - 1) * Number(limit);

    const [data, total] = await Promise.all([
      this.prisma.admin.findMany({
        skip,
        take: Number(limit),
        orderBy: { createdAt: "desc" },
        where: {
          isDeleted: false,
          role: { not: "superadmin" }
        },
        select: {
          id: true,
          email: true,
          phone: true,
          name: true,
          avatarUrl: true,
          role: true,
          createdAt: true,
          updatedAt: true
        }
      }),
      this.prisma.admin.count({
        where: {
          isDeleted: false,
          role: { not: "superadmin" }
        }
      })
    ]);

    return {
      data,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / limit)
      }
    };
  }

  softDelete(id) {
    return this.prisma.admin.update({
      where: { id: Number(id) },
      data: { isDeleted: true }
    });
  }



  findAllRoles() {
    return this.prisma.adminRole.findMany({ orderBy: { createdAt: "desc" } });
  }

  createRole(data) {
    return this.prisma.adminRole.create({ data: { name: data.name, module: data.module } });
  }
  updateRole(id, data) {
    return this.prisma.adminRole.update({ where: { id }, data });
  }



  /**
   * @param {object} filter
   * @param {{ page?: number, limit?: number, sort?: 'asc' | 'desc' }} opts
   */
  async paginate(filter = {}, { page = 1, limit = 20, sort = 'desc' } = {}) {
    const skip = (page - 1) * limit;
    const total = await this.count(filter);
    const data = await this.findMany({
      where: filter,
      skip,
      take: limit,
      orderBy: { createdAt: sort },
    });
    return { total, page, limit, data };
  }
}

module.exports = { AdminRepository };
