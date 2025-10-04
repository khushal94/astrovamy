// src/modules/user/user.repo.js
const { validateAndParseDate } = require('../../../config/helper');
const { BaseRepository } = require('../../../shared/base.repository');

class SessionRepository extends BaseRepository {
    /**
     * @param {import('@prisma/client').PrismaClient} prisma
     */
    constructor(prisma) {
        super(prisma, 'session');
        this.prisma = prisma;
    }


    async findById(sessionId) {
        return this.prisma.session.findUnique({
            where: { id: sessionId },
            include: { astrologer: true, user: true },
        });
    }

    async updateSession(sessionId, data) {
        return this.prisma.session.update({
            where: { id: sessionId },
            data,
        });
    }

    async deductUserWallet(userId, amount) {
        return this.prisma.userWallet.update({
            where: { userId },
            data: {
                walletBalance: { decrement: amount },
            },
        });
    }

    async creditAstrologerWallet(astrologerId, amount) {
        return this.prisma.astrologerWallet.update({
            where: { astrologerId },
            data: {
                walletBalance: { increment: amount },
            },
        });
    }

    async findAstrologerById(astrologerId) {
        return this.prisma.astrologer.findUnique({
            where: { id: astrologerId }
        });
    }

    async findUserById(userId) {
        return this.prisma.user.findUnique({
            where: { id: userId }
        });
    }

    async findQueueById(queueId) {
        return this.prisma.queue.findUnique({
            where: { id: queueId },
        });
    }

    async createSession(data) {
        return this.prisma.session.create({ data });
    }

    async findSessionByQueueId(queueId) {
        return this.prisma.session.findFirst({
            where: { queueId },
            include: { astrologer: true, user: true },
        });
    }


}

module.exports = { SessionRepository };