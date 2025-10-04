const { makeQueueService } = require('./queue.service');


async function createQueue(req, reply) {

    const svc = makeQueueService(req.server.prisma);
    const userId = req.user.sub;
    console.log(req.user, 'req.user');
    let data = req.body;
    data.userId = userId;
    try {
        const queue = await svc.createQueue(data);

        return reply.send({
            success: true,
            message: "Queue request created successfully",
            data: queue
        });
    } catch (error) {
        console.error("Error creating queue:", error);
        return reply.status(400).send({
            success: false,
            message: error.message || "Something went wrong"
        });
    }
}

async function fetchActiveQueues(req, reply) {
    const svc = makeQueueService(req.server.prisma);
    const astrologerId = req.user.sub;

    try {
        console.log(astrologerId, 'astrologerId listing');
        const queues = await svc.getActiveQueues(astrologerId);

        return reply.send({
            success: true,
            message: "Active requests fetched successfully",
            data: queues
        });
    } catch (error) {
        console.error("Error fetching active queues:", error);
        return reply.status(400).send({
            success: false,
            message: error.message || "Something went wrong"
        });
    }
}


async function acceptQueue(req, reply) {
    const svc = makeQueueService(req.server.prisma);
    const astrologerId = req.user.sub;
    const queueId = Number(req.params.id);

    try {
        await svc.acceptQueue(req.server.io, queueId, astrologerId);
        return reply.send({ success: true, message: "Queue accepted" });
    } catch (error) {
        console.error("Error accepting queue:", error);
        return reply.status(400).send({
            success: false,
            message: error.message || "Something went wrong"
        });
    }
}

async function rejectQueue(req, reply) {
    const svc = makeQueueService(req.server.prisma);
    const astrologerId = req.user.sub;
    const queueId = Number(req.params.id);

    try {
        await svc.rejectQueue(req.server.io, queueId, astrologerId);
        return reply.send({ success: true, message: "Queue rejected" });
    } catch (error) {
        console.error("Error rejecting queue:", error);
        return reply.status(400).send({
            success: false,
            message: error.message || "Something went wrong"
        });
    }
}

module.exports = { createQueue, acceptQueue, rejectQueue, fetchActiveQueues };
