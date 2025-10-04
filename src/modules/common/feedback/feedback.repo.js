const { BaseRepository } = require('../../../shared/base.repository');

class FeedbackRepository extends BaseRepository {
    /**
     * @param {import('@prisma/client').PrismaClient} prisma
     */
    constructor(prisma) {
        super(prisma, 'feedback');
        this.prisma = prisma;
    }

    create(data) {
        return this.prisma.feedback.create({ data });
    }

    async findAll({ page = 1, limit = 10 }) {
        const skip = (Number(page) - 1) * Number(limit);

        const [data, total] = await Promise.all([
            this.model.findMany({
                skip,
                take: Number(limit),
                orderBy: { createdAt: 'desc' },
                include: {
                    user: {
                        select: {
                            id: true,
                            firstName: true,
                            lastName: true,
                            avatarUrl: true
                        }
                    },
                    astrologer: {
                        select: {
                            id: true,
                            firstName: true,
                            lastName: true,
                            avatarUrl:true
                        }
                    }
                }
            }),
            this.model.count()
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

    findById(id) {
        return this.prisma.feedback.findUnique({
            where: { id: Number(id) }
        });
    }

    update(id, data) {
        return this.prisma.feedback.update({
            where: { id: Number(id) },
            data
        });
    }

    delete(id) {
        return this.prisma.feedback.delete({
            where: { id: Number(id) }
        });
    }
}

module.exports = { FeedbackRepository };
