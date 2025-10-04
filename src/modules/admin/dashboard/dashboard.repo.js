// src/modules/blog/blog.repo.js
const { BaseRepository } = require('../../../shared/base.repository');

class DashboardRepository extends BaseRepository {
    /** @param {import('@prisma/client').PrismaClient} prisma */
    constructor(prisma) {
        super(prisma, 'dashboardMetric');
    }



    async findOrCreateWeeklyMetric() {
        const now = new Date();

        // Find the most recent record
        const latest = await this.prisma.dashboardMetric.findFirst({
            orderBy: { snapshotDate: 'desc' },
        });

        // If we already have this week’s record, just return it
        if (latest) {
            const diffDays = Math.floor((now - latest.snapshotDate) / (1000 * 60 * 60 * 24));
            if (diffDays < 7) {
                return latest;
            }
        }

        // Otherwise calculate fresh metrics
        const callRequests = await this.prisma.session.count({ where: { type: 'voice' } });
        const chatRequests = await this.prisma.session.count({ where: { type: 'text' } });
        const reportRequests = await this.prisma.session.count({ where: { type: 'report' } });

        const totalEarning = await this.prisma.payment.aggregate({
            _sum: { amount: true },
        });

        const totalCustomers = await this.prisma.user.count();
        const totalAstrologers = await this.prisma.astrologer.count();
        //   const totalOrders = await this.prisma.storeOrder.count();
        const totalStories = await this.prisma.story.count();

        const data = {
            snapshotDate: now,
            callRequests,
            chatRequests,
            reportRequests,
            totalEarning: totalEarning._sum.cost || 0,
            totalCustomers,
            totalAstrologers,
            // totalOrders,
            totalStories,
        };

        return this.prisma.dashboardMetric.create({ data });
    }



    async getLast12MonthsMetrics() {
        const now = new Date();
        const start = new Date(now.getFullYear(), now.getMonth() - 11, 1); // 12 months back

        // Aggregate earnings by month
        const earnings = await this.prisma.payment.groupBy({
            by: ['createdAt'],
            _sum: { amount: true }, // 👈 make sure field is correct (amount / cost)
            where: {
                createdAt: { gte: start },
            },
        });

        // Aggregate requests by month
        const requests = await this.prisma.session.groupBy({
            by: ['startedAt'],
            _count: { _all: true },
            where: {
                startedAt: { gte: start },
            },
        });

        // Prepare results
        const earningsResult = [];
        const requestsResult = [];

        for (let i = 0; i < 12; i++) {
            const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const month = date.toLocaleString('default', { month: 'short' });
            const year = date.getFullYear();

            // Earnings
            const earningRow = earnings.find(e =>
                e.createdAt.getMonth() === date.getMonth() &&
                e.createdAt.getFullYear() === date.getFullYear()
            );
            earningsResult.unshift({
                month,
                year,
                totalEarning: earningRow?._sum.amount || 0,
            });

            // Requests
            const requestRow = requests.find(r =>
                r.startedAt.getMonth() === date.getMonth() &&
                r.startedAt.getFullYear() === date.getFullYear()
            );
            requestsResult.unshift({
                month,
                year,
                totalRequests: requestRow?._count._all || 0,
            });
        }

        return {
            earnings: earningsResult,
            requests: requestsResult,
        };
    }



    async getUnverifiedAstrologers(limit = 50) {
        return this.prisma.astrologer.findMany({
            where: {
                isApproved: false, // assuming "isApproved" is the flag
            },
            take: limit,
            orderBy: { createdAt: "desc" }, // newest first
            select: {
                id: true,
                firstName: true,
                lastName: true,
                phone: true,
                isApproved: true,
                createdAt: true,
                languages: true,
                avatarUrl: true,
                primarySkills: true,
                chatBookings: true,
            },
        });
    }

    // 2. Get top astrologers by total bookings
    async getTopAstrologers(limit = 10) {
        return this.prisma.astrologer.findMany({
            orderBy: {
                totalBookings: "desc", // make sure "totalBookings" exists in astrologer table
            },
            take: limit,
            select: {
                id: true,
                firstName: true,
                lastName: true,
                phone: true,
                isApproved: true,
                createdAt: true,
                languages: true,
                avatarUrl: true,
                callBookings: true,
                chatBookings: true,
            },
        });
    }








}

module.exports = { DashboardRepository };