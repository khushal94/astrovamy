const { RequestRepository } = require('./request.repo');

/**
 * @param {import('@prisma/client').PrismaClient} prisma
 */
function requestService(prisma) {
    const repo = new RequestRepository(prisma);


    async function getAstrologerDashboard(astrologerId) {
        const astrologer = await repo.getAstrologer(astrologerId);

        if (!astrologer) {
            throw new Error("Astrologer not found");
        }

        const requests = await repo.getRequestCounts(astrologerId);

        return {
            astrologerName: astrologer.name,
            chatOnline: astrologer.chatOnline,
            callOnline: astrologer.callOnline,
            totalEarnings: astrologer.earnings,
            totalWithdraw: astrologer.withdraw,
            requests,

        };
    }


    async function getQueueList(astrologerId, type, page, limit) {
        return await repo.getQueueList(astrologerId, type, page, limit);
    }


    async function getPayments(page = 1, limit = 10, astrologerId) {
        const { sessions, total } = await repo.getPayments(page, limit, astrologerId);

        return {
            data: sessions,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
            },
        };
    }






    return { getAstrologerDashboard, getQueueList, getPayments };

}

module.exports = { requestService };