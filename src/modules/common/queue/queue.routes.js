const { createQueue, acceptQueue, rejectQueue, fetchActiveQueues } = require('./queue.controller');

async function queueRoutes(fastify) {
    fastify.register(function (f) {
        f.addHook('preHandler', f.authenticate);
        f.post('/user/queue', createQueue);
        f.post('/astrologer/queue/:id/accept', acceptQueue);
        f.post('/astrologer/queue/:id/reject', rejectQueue);
        f.get('/astrologer/queue/list', fetchActiveQueues);
    });
}

module.exports = queueRoutes;
