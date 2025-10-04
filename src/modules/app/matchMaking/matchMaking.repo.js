const { BaseRepository } = require('../../../shared/base.repository');

class MatchMakingRepository extends BaseRepository {

    /**
  * @param {import('@prisma/client').PrismaClient} prisma
  */

    constructor(prisma) {
        super(prisma, 'matchRequest');
        this.prisma = prisma;
    }

    async findKundliById(id) {
        return this.prisma.kundliChart.findUnique({
            where: { id }
        });
    }

    async createMatchRequest(data) {
        return this.model.create({
            data
        });
    }

    async findMatchRequest(boyChartId, girlChartId) {
        return this.model.findFirst({
            where: {
                boyChartId: boyChartId,
                girlChartId: girlChartId
            }
        });
    }

}

module.exports = { MatchMakingRepository };
