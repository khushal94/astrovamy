// src/modules/dashboard/dashboard.routes.js

const { getDashboardController, testApiController } = require('./dashboard.controller');

async function dashboardRoutes(fastify) {
  fastify.get('/dashboard', getDashboardController);
  fastify.get('/test', testApiController);
}

module.exports = dashboardRoutes;
