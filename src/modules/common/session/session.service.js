const { createAstrologerNotification } = require('../../../config/notification/astrologer');
const { createUserNotification } = require('../../../config/notification/user');
const { AppError, BadRequestError } = require('../../../shared/errors');
const { SessionRepository } = require('./session.repo');
/**
 * @param {import('@prisma/client').PrismaClient} prisma
 */

function makeSessionService(prisma) {

    const repo = new SessionRepository(prisma);

    return {


        async createSessionByQueue(queueId) {
            const queue = await repo.findQueueById(queueId);
            if (!queue) {
                throw new Error("Queue not found");
            }

            const existingSession = await repo.findSessionByQueueId(queueId);
            if (existingSession) {
                throw new Error("Session already started for this queue");
            }

            const type = queue.requestType;

            const session = await repo.createSession({
                userId: queue.userId,
                astrologerId: queue.astrologerId,
                type,
                startedAt: new Date(),
                queueId
            });

            return session;
        },

        async endSession(queueId) {
            const session = await repo.findSessionByQueueId(queueId);
            if (!session || !session.startedAt) {
                throw new BadRequestError("Invalid session");
            }
            if (session.endedAt) {
                throw new BadRequestError("Session already ended!");
            }

            const endedAt = new Date();
            const minutes = Math.ceil(
                (endedAt.getTime() - session.startedAt.getTime()) / 60000
            );

            let rate = 0;

            switch (session.type) {
                case "text":
                    rate = session.astrologer.chatRate;
                    break;
                case "voice":
                    rate = session.astrologer.voiceCallRate;
                    break;
                case "video":
                    rate = session.astrologer.videoCallRate;
                    break;
                case "report":
                    rate = session.astrologer.reportRate;
                    break;
                default:
                    throw new Error("Unsupported session type");
            }

            const totalAmount = Number((minutes * rate).toFixed(2));
            console.log(totalAmount, 'totalAmount---', 'rate------', rate, 'minutes-----', minutes);

            const commissionPct = session.commissionPct || 10; // default 10%
            console.log(commissionPct, 'commissionPct---');

            const astrologerAmount = Number((totalAmount * ((100 - commissionPct) / 100)).toFixed(2));
            console.log(astrologerAmount, 'astrologerAmount---');

            const commissionValue = Number((totalAmount - astrologerAmount).toFixed(2));
            console.log(commissionValue, 'commissionValue---');

            console.log(session.astrologer.walletBalance, "astrologer wallet", "user wallet", session.user.walletBalance);

            return await prisma.$transaction(async (tx) => {
                // Update session
                const updatedSession = await tx.session.update({
                    where: { id: session.id },
                    data: {
                        endedAt,
                        chargedMinutes: minutes,
                        totalAmount,
                        commissionPct,
                        commissionValue
                    },
                });

                // Deduct from user wallet
                await tx.user.update({
                    where: { id: session.userId },
                    data: {
                        walletBalance: { decrement: totalAmount },
                    },
                });

                // Credit astrologer wallet
                await tx.astrologer.update({
                    where: { id: session.astrologerId },
                    data: {
                        walletBalance: { increment: astrologerAmount },
                    },
                });

                return updatedSession;
            });
        },

    };

}

module.exports = { makeSessionService };