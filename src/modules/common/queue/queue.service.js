const { createAstrologerNotification } = require('../../../config/notification/astrologer');
const { createUserNotification } = require('../../../config/notification/user');
const { AppError } = require('../../../shared/errors');
const { QueueRepository } = require('./queue.repo');
/**
 * @param {import('@prisma/client').PrismaClient} prisma
 */

function makeQueueService(prisma) {

    const repo = new QueueRepository(prisma);
    const VALID_REQUEST_TYPES = ['chat', 'voice', 'video'];

    return {

        async createQueue(data) {

            const { userId, astrologerId, requestType } = data;

            console.log(userId, 'userId');
            if (!astrologerId) {
                throw new Error("Astrologer ID is required");
            }

            if (!VALID_REQUEST_TYPES.includes(requestType)) {
                throw new Error("Invalid request type. Must be 'chat', / 'voice', / 'call'");
            }

            const astrologer = await repo.findAstrologerById(astrologerId);
            if (!astrologer) {
                throw new Error("Astrologer not found");
            }

            const existing = await repo.findTodayRequest(userId, requestType);

            // if (existing) {
            //     const err = new Error("Request already exists for today");
            //     err.status = 201; // custom status
            //     throw err;
            // }

            // if (requestType === 'chat' && !astrologer.isChatAvailable) {
            //     throw new Error("Astrologer is not available for chat");
            // }

            // if (requestType === 'call' && !astrologer.isCallAvailable) {
            //     throw new Error("Astrologer is not available for call");
            // }

            const kundliData = await repo.createKundli(data, userId);
            console.log(kundliData, 'kundliData');

            let kundliId = null;
            if (kundliData?.id) {
                kundliId = kundliData.id;
            }

            createUserNotification(prisma, {
                userId,
                title: "Request sent successfully",
                description: "Request sent to astrologer, please wait till astrologer accepts your request",
            });

            let type = requestType;
            if(requestType == 'voice' || requestType == "video"){
                type = requestType+' call';
            }

            createAstrologerNotification(prisma, {
                astrologerId,
                title: "Received new request!",
                description: "New request is received for "+type+", please answer!",
                fcmToken:astrologer?.fcmToken
            });

            const queue = await repo.createQueue({
                userId,
                astrologerId,
                requestType,
                kundliId
            });

            return queue;
        },


        async acceptQueue(io, queueId, astrologerId) {
            const queue = await repo.findById(queueId);
            if (!queue) throw new Error('Queue not found');
            console.log(queue, 'queue');
            if (queue.astrologerId !== astrologerId) throw new Error('Unauthorized! Logged in astrologer does not match');

            await repo.updateStatus(queueId, 'accepted');
            io.to(`queue-${queueId}`).emit('queueUpdate', {
                queueId,
                status: 'accepted'
            });

            return queue;
        },

        async rejectQueue(io, queueId, astrologerId) {
            const queue = await repo.findById(queueId);
            if (!queue) throw new Error('Queue not found');
            if (queue.astrologerId !== astrologerId) throw new Error('Unauthorized! Logged in astrologer does not match');

            await repo.updateStatus(queueId, 'rejected');
            io.to(`queue-${queueId}`).emit('queueUpdate', {
                queueId,
                status: 'rejected'
            });

            return queue;
        },

        async getActiveQueues(astrologerId) {
            return repo.findActiveQueues(astrologerId);
        }

    };
}

module.exports = { makeQueueService };
