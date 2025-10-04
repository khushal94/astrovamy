// src/modules/dashboard/dashboard.controller.js

const { makeDashboardService } = require('./dashboard.service');
const { success } = require('../../../shared/responses'); 

async function getDashboardController(req, reply) {
  const svc = makeDashboardService(req.server.prisma);
  const data = await svc.getDashboardStats();
  reply.send(success(data, 'Dashboard data fetched successfully'));
}

async function testApiController(req, reply) {
  reply.send({
    success: true,
    message: 'Astrova API working!'
  });
}

module.exports = {
  getDashboardController,
  testApiController
};
