const { BaseRepository } = require('../../../shared/base.repository');

/**
 * @param {import('@prisma/client').PrismaClient} prisma
 */
class HoroscopeRepository extends BaseRepository {
    constructor(prisma) {
        super(prisma, 'horoscope');
        this.prisma = prisma;
    }

    async findHoroscope({ sign, type, periodStart, periodEnd }) {
        console.log('Finding horoscope:', { sign, type, periodStart, periodEnd });
        return this.model.findFirst({
            where: {
                sign: sign.toLowerCase(),
                type: type,
                periodStart: periodStart,
                periodEnd: periodEnd
            }
        });
    }

    async createHoroscope(data) {
        return this.model.create({ data });
    }
}

module.exports = { HoroscopeRepository };
