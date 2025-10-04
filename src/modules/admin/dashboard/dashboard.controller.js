const { makeDashboardService } = require('./dashboard.service');

async function getDashboardController(req, reply) {
  try {
    const svc = makeDashboardService(req.server.prisma);

    const metric = await svc.getOrCreateWeeklyMetric();

    reply.send({ success: true, data: metric });
  } catch (err) {
    console.error(err);
    reply.status(500).send({
      success: false,
      message: 'Error fetching dashboard metric',
    });
  }
}

module.exports = { getDashboardController };