// src/modules/blog/blog.repo.js
const { BaseRepository } = require('../../../shared/base.repository');

class CommissionRepository extends BaseRepository {
    /** @param {import('@prisma/client').PrismaClient} prisma */
    constructor(prisma) {
        super(prisma, 'commissionSetting');
    }


    async findAll({ page = 1, limit = 10, search = '' }) {
        const skip = (Number(page) - 1) * Number(limit);

        const [data, total] = await Promise.all([
            this.model.findMany({
                skip,
                take: Number(limit),
                where: search
                    ? {
                        astrologer: {
                            OR: [
                                { firstName: { contains: search, mode: 'insensitive' } },
                                { lastName: { contains: search, mode: 'insensitive' } },
                                { phone: { contains: search, mode: 'insensitive' } }
                            ]
                        }
                    }
                    : {},
                include: {
                    astrologer: { select: { firstName: true, lastName: true, phone: true } },
                    addedByAdmin: { select: { id: true, name: true } },
                    updatedByAdmin: { select: { id: true, name: true } }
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


    getById(id) {
        return this.model.findUnique({ where: { id: Number(id) } });
    }

    findByTypeAndAstrologerId(type, astrologerId) {
        return this.model.findFirst({
            where: { type, astrologerId }
        });
    }

}

module.exports = { CommissionRepository };