const { requestService } = require('./request.service');

async function dashboard(req, reply) {

  try {
    const astrologerId = req.user.sub;
    const svc = requestService(req.server.prisma);
    const data = await svc.getAstrologerDashboard(astrologerId);
    reply.send({ success: true, data });
  } catch (err) {
    reply.status(500).send({ success: false, message: err.message });
  }

}

async function getQueueList(req, reply) {
  try {
    const astrologerId = req.user.sub; // logged-in astrologer
    console.log(astrologerId, 'astrologerId');
    const { type } = req.params;
    const { page = 1, limit = 10 } = req.query;

    if (!type || !["call", "chat"].includes(type)) {
      return reply.status(400).send({ success: false, message: "Invalid type. Must be 'call' or 'chat'" });
    }

    const svc = requestService(req.server.prisma);
    const data = await svc.getQueueList(astrologerId, type, parseInt(page), parseInt(limit));

    reply.send({ success: true, data: data.rows, pagination: data.pagination });
  } catch (err) {
    reply.status(500).send({ success: false, message: err.message });
  }
}


async function getPayments(req, reply) {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const astrologerId = req.user.sub;
    const svc = requestService(req.server.prisma);
    const result = await svc.getPayments(page, limit, astrologerId);

    reply.send({ success: true, ...result });
  } catch (err) {
    console.error(err);
    reply.status(500).send({ success: false, message: "Failed to fetch sessions" });
  }
}


module.exports = {
  dashboard,
  getQueueList,
  getPayments
};
