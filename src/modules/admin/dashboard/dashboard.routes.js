const { getDashboardController } = require('./dashboard.controller');

async function dashboardRoutes(fastify) {
    fastify.register(async function (f) {
        const { authenticate } = fastify;
        f.addHook('preHandler', authenticate);

        f.get('/admin/dashboard', getDashboardController);

    });
}

module.exports = dashboardRoutes;
