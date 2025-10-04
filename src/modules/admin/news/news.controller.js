const { extractPayloadLocation } = require('../../../config/helper');
const { makeNewsService } = require('./news.service');

async function getAllNews(req, reply) {
    const svc = makeNewsService(req.server.prisma);
    const page = Number(req.query.page) || 1;
    const pageSize = Number(req.query.limit) || 10;
    const news = await svc.getAll({ page, pageSize });
    reply.send({ success: true, data: news.data, pagination: news.pagination });
}

async function getNewsById(req, reply) {

    const svc = makeNewsService(req.server.prisma);
    const news = await svc.getById(req.params.id);
    reply.send({ success: true, data: news });
}

async function createNews(req, reply) {
    const payload = await extractPayloadLocation(req, 'news');
    if (payload.date) {
        const parsedDate = new Date(payload.date);
        if (isNaN(parsedDate.getTime())) {
            return reply.status(400).send({ success: false, message: "Invalid date format" });
        }
        payload.date = parsedDate;
    }
    const svc = makeNewsService(req.server.prisma);
    const actorId = req.user?.id || 0; // get from auth token if available
    const created = await svc.create(payload, actorId);
    reply.send({ success: true, data: created, message: 'News created successfully' });
}

async function updateNews(req, reply) {
    const payload = await extractPayloadLocation(req, 'news');
    if (payload.date) {
        const parsedDate = new Date(payload.date);
        if (isNaN(parsedDate.getTime())) {
            return reply.status(400).send({ success: false, message: "Invalid date format" });
        }
        payload.date = parsedDate;
    }
    const svc = makeNewsService(req.server.prisma);
    const actorId = req.user?.id || 0; // get from auth token if available
    const updated = await svc.update(req.params.id, payload, actorId);
    reply.send({ success: true, data: updated, message: 'News updated successfully' });
}

async function deleteNews(req, reply) {
    const svc = makeNewsService(req.server.prisma);
    await svc.delete(req.params.id);
    reply.send({ success: true, message: 'News deleted successfully' });
}

async function toggleStatus(req, reply) {
    const { id } = req.params;
    const svc = makeNewsService(req.server.prisma);
    const updatedNews = await svc.toggleNewsStatus(id);

    reply.send({
        success: true,
        message: "News status updated successfully",
        data: updatedNews
    });

}


module.exports = {
    getAllNews,
    getNewsById,
    createNews,
    updateNews,
    deleteNews,
    toggleStatus
};