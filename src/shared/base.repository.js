class BaseRepository {
  /**
   * @param {import('@prisma/client').PrismaClient} prisma
   * @param {string} modelName
   */
  constructor(prisma, modelName) {
    this.prisma = prisma;
    this.model = prisma[modelName];
  }

  findById(id) { return this.model.findUnique({ where: { id: +id } }); }
  findMany(args = {}) { return this.model.findMany(args); }
  count(where = {}) { return this.model.count({ where }); }


  async create(data, actorId = 0) {
    if (actorId) {
      data.addedBy = actorId;
    }
    const result = await this.model.create({ data });
    this.logAudit('create', result, actorId, this.model);
    return result;
  }

  async update(id, data, actorId = 0) {
     if (actorId) {
      data.updatedBy = actorId;
    }
    const result = await this.model.update({
      where: { id: +id },
      data,
    });
    this.logAudit('UPDATE', result, actorId, this.model);
    return result;
  }

  async delete(id, actorId = 0) {
    const result = await this.model.delete({
      where: { id: +id },
    });
    await this.logAudit('DELETE', result, actorId);
    return result;
  }


  async logAudit(action, snapshot, actorId, targetType = this.model) {
    try {

      const cleanSnapshot = snapshot
        ? JSON.parse(JSON.stringify(snapshot)) // remove circular refs
        : {};


      //console.log('Audit log:', { action, actorId, targetType, snapshot: cleanSnapshot });

      await this.prisma.auditLog.create({
        data: {
          actorId,
          action: `${action}_${this.model}`,
          targetType: this.model.name, // <-- now properly set
          targetId: 'N/A',
          snapshotJson: cleanSnapshot
        }
      });
    } catch (err) {
      console.error('Audit log failed:', err);
    }
  }

  async findAllWithPagination({ page = 1, limit = 10 }) {
    const skip = (Number(page) - 1) * Number(limit);

    const [data, total] = await Promise.all([
      this.model.findMany({
        skip,
        take: Number(limit),
        orderBy: { createdAt: 'desc' },
        include: {
          by: { select: { id: true, firstName: true, lastName: true, avatarUrl: true } },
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

module.exports = { BaseRepository };
