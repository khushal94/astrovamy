const { makePageService } = require('./pages.service');

async function createPage(req, reply) {
    try {
        const svc = makePageService(req.server.prisma);
        const page = await svc.createPage(req.body, req.user.id);
        reply.send({ success: true, data: page });
    } catch (err) {
        reply.status(500).send({ success: false, message: err.message });
    }
}

async function getAllPages(req, reply) {
     const { title } = req.query;
    const svc = makePageService(req.server.prisma);
    const pages = await svc.getAllPages({ title });
    reply.send({ success: true, data: pages });
}

async function getPageById(req, reply) {
    const svc = makePageService(req.server.prisma);
    const page = await svc.getPageById(req.params.id);
    reply.send({ success: true, data: page });
}

async function updatePage(req, reply) {
    try {
        const svc = makePageService(req.server.prisma);
        const page = await svc.updatePage(req.params.id, req.body, req.user.id);
        reply.send({ success: true, data: page });
    } catch (err) {
        reply.status(500).send({ success: false, message: err.message });
    }
}

async function deletePage(req, reply) {
    const svc = makePageService(req.server.prisma);
    await svc.deletePage(req.params.id, req.user.id);
    reply.send({ success: true, message: 'Page deleted' });
}

async function togglePageStatus(req, reply) {
  try {
    const svc = makePageService(req.server.prisma);
    const page = await svc.togglePageStatus(req.params.id);

    if (!page) {
      return reply.status(404).send({ success: false, message: 'Page not found' });
    }

    reply.send({ success: true, data: page, message: 'Page status toggled' });
  } catch (err) {
    reply.status(500).send({ success: false, message: err.message });
  }
}

module.exports = {
    createPage,
    getAllPages,
    getPageById,
    updatePage,
    deletePage,
    togglePageStatus
};
