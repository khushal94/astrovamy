// src/modules/blog/blog.repo.js
const { BaseRepository } = require('../../../shared/base.repository');

class BlogRepository extends BaseRepository {
  /** @param {import('@prisma/client').PrismaClient} prisma */
  constructor(prisma) {
    super(prisma, 'blog');
  }

  listPublished() {
    return this.findMany({
      where: { isPublished: true },
      orderBy: { publishedAt: 'desc' },
    });
  }

  findBySlug(slug) {
    return this.model.findUnique({ where: { slug } });
  }

  findById(id) {
    return this.model.findUnique({ where: { id } });
  }

  togglePublished(id, isPublished) {
    return this.update(id, {
      isDraft: !isPublished,
      publishedAt: isPublished ? new Date() : null,
    });
  }

  async findAll({ page = 1, limit = 10 }) {
    const skip = (Number(page) - 1) * Number(limit);

    const [data, total] = await Promise.all([
      this.model.findMany({
        skip,
        take: Number(limit),
        include: {
          addedBy: { select: { id: true, name: true } },
          updatedBy: { select: { id: true, name: true } }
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

  async update(id, data, actorId = 0) {
    console.log(id, 'id');
    console.log(data, 'data');
    if (actorId) {
      data.updatedById = actorId;  // ✅ updates FK column directly
    }
    const result = await this.model.update({
      where: { id: +id },
      data,
    });
    return result;
  }


  async create(data, actorId = 0) {
    if (actorId) {
      data.addedById = actorId;
    }
    const result = await this.model.create({ data });
    return result;
  }

}

module.exports = { BlogRepository };
