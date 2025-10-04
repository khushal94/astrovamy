const {
    addMatchRequestHandler,
    getMatchReportHandler
} = require('./matchMaking.controller');

module.exports = async function (fastify) {

    fastify.register(function (f) {
        f.addHook('preHandler', f.authenticate);

        f.post('/match/add', addMatchRequestHandler);
        f.post('/match/report', getMatchReportHandler);
    });

};
