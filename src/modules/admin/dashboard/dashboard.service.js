const { DashboardRepository } = require('./dashboard.repo');
const { AppError } = require('../../../shared/errors');

/** @param {import('@prisma/client').PrismaClient} prisma */

function makeDashboardService(prisma) {
    const repo = new DashboardRepository(prisma);



    async function getOrCreateWeeklyMetric() {
        // Get weekly metric (existing logic in repo)
        const weeklyMetric = await repo.findOrCreateWeeklyMetric();

        // Get monthly graph for last 12 months
        const monthlyGraph = await repo.getLast12MonthsMetrics();

        // Get 50 unverified astrologers
        const unverifiedAstrologers = await repo.getUnverifiedAstrologers(50);

        // Get top astrologers by total bookings
        const topAstrologers = await repo.getTopAstrologers(10);

        return {
            weeklyMetric,
            monthlyGraph,
            unverifiedAstrologers,
            topAstrologers,
        };
    }





    return {
        getOrCreateWeeklyMetric
    };
}

module.exports = { makeDashboardService };