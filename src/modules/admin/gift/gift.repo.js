// src/modules/skillSetting/skillSetting.repo.js
const { BaseRepository } = require('../../../shared/base.repository');

class GiftSettingRepository extends BaseRepository {
    /**
     * @param {import('@prisma/client').PrismaClient} prisma
     */
    constructor(prisma) {
        super(prisma, 'giftSetting');
        this.prisma = prisma;
    }

    create(data) {
        data.amount = Number(data.amount);
        return this.model.create({ data });
    }

    async findAll({ page = 1, limit = 10 }) {
        const skip = (Number(page) - 1) * Number(limit);

        const [data, total] = await Promise.all([
            this.model.findMany({
                skip,
                take: Number(limit),
                where: { isDeleted: false },
                include: {
                    addedByAdmin: { select: { id: true, name: true } },
                    updatedByAdmin: { select: { id: true, name: true } }
                },
            }),
            this.model.count({
                where: { isDeleted: false }
            })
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
        return this.model.findUnique({
            where: { id: Number(id) },
        });
    }

    findActive() {
        return this.model.findMany({
            where: { isActive: true },
        });
    }

    update(id, data) {
        if (data?.amount) {
            data.amount = Number(data.amount);
        }
        return this.model.update({
            where: { id: Number(id) },
            data,
        });
    }

    toggleStatus(id, isActive) {
        return this.model.update({
            where: { id: Number(id) },
            data: { isActive },
        });
    }

    delete(id) {
        return this.model.delete({
            where: { id: Number(id) },
        });
    }

    getByName(name) {
        return this.model.findFirst({
            where: { name },
        });
    }


}

module.exports = { GiftSettingRepository };
