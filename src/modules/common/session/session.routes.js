const { createSessionByQueue, endSession } = require('./session.controller');

async function queueRoutes(fastify) {
    fastify.register(function (f) {
        f.addHook('preHandler', f.authenticate);

        f.post("/start-session", createSessionByQueue);
        f.post("/end-session", endSession);
    });
}

module.exports = queueRoutes;

