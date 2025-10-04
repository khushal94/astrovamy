const {
    dashboard,
    getQueueList,
    getPayments
} = require('./request.controller');

module.exports = async function (fastify) {

    const { authenticate } = fastify;

    fastify.register(async function (f) {
        f.addHook('preHandler', authenticate);
        f.get('/astrologer/dashboard', dashboard);
        f.get('/astrologer/request/:type', getQueueList);
        f.get('/astrologer/payments', getPayments);
    });


};
