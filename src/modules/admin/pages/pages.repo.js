const { BaseRepository } = require('../../../shared/base.repository');

class PagesRepository extends BaseRepository {
    constructor(prisma) {
        super(prisma, 'page');
    }


    async findAll(filter = {}) {
        const { title } = filter;

        return this.prisma.page.findMany({
            where: {
                ...(title && {
                    title: {
                        contains: title,
                    }
                })
            },
            orderBy: { createdAt: 'desc' }
        });
    }

    async findById(id) {
        return this.prisma.page.findUnique({ where: { id: Number(id) } });
    }


    async toggleStatus(id) {
        const page = await this.prisma.page.findUnique({ where: { id: Number(id) } });
        if (!page) return null;

        return this.prisma.page.update({
            where: { id: Number(id) },
            data: { isActive: !page.isActive }
        });
    }


}

module.exports = { PagesRepository };