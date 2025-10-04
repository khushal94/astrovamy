const { makeStoryService } = require('./stories.service');


async function createStoryController(request, reply) {
    try {
        const svc = makeStoryService(request.server.prisma);
        const actorId = request.user?.id;
        const story = await svc.createStory(request.body, actorId);
        reply.send({ success: true, data: story });
    } catch (error) {
        reply.code(400).send({ success: false, message: error.message });
    }
}

async function getStoryByIdController(request, reply) {
    try {
        const svc = makeStoryService(request.server.prisma);
        const story = await svc.getStoryById(Number(request.params.id));
        if (!story) {
            return reply.code(404).send({ success: false, message: 'Story not found' });
        }
        reply.send({ success: true, data: story });
    } catch (error) {
        reply.code(400).send({ success: false, message: error.message });
    }
}

async function getAllStoriesController(request, reply) {
    try {
        const svc = makeStoryService(request.server.prisma);
        const page = Number(request.query.page) || 1;
        const pageSize = Number(request.query.limit) || 10;
        const result = await svc.getAllStories({ page, pageSize });
        reply.send({ success: true, data: result.data, pagination: result.pagination });
    } catch (error) {
        reply.code(400).send({ success: false, message: error.message });
    }
}

async function updateStoryController(request, reply) {
    try {
        const svc = makeStoryService(request.server.prisma);
           const actorId = request.user?.id;
        const updated = await svc.updateStory(Number(request.params.id), request.body, actorId);
        reply.send({ success: true, data: updated });
    } catch (error) {
        reply.code(400).send({ success: false, message: error.message });
    }
}

async function deleteStoryController(request, reply) {
    try {
        const svc = makeStoryService(request.server.prisma);
        const actorId = request.user?.id;
        await svc.deleteStory(Number(request.params.id), actorId);
        reply.send({ success: true, message: 'Story deleted' });
    } catch (error) {
        reply.code(400).send({ success: false, message: error.message });
    }
}

module.exports = {
    createStoryController,
    getStoryByIdController,
    getAllStoriesController,
    updateStoryController,
    deleteStoryController,
};
