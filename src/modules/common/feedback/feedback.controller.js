const { makeFeedbackService } = require('./feedback.service');

async function createFeedback(request, reply) {
    try {
        const data = request.body;
        const svc = makeFeedbackService(request.server.prisma);
        const feedback = await svc.createFeedback(data);
        reply.send({ success: true, data: feedback });
    } catch (error) {
        console.error(error);
        reply.status(500).send({ success: false, message: 'Error creating feedback' });
    }
}

async function getAllFeedbacks(request, reply) {
    try {
        const svc = makeFeedbackService(request.server.prisma);
        const { page = 1, limit = 10 } = request.query;
        const feedbacks = await svc.getAllFeedbacks({ page: Number(page), limit: Number(limit) });

        reply.send({ success: true, pagination:feedbacks.pagination, data: feedbacks.data });
    } catch (error) {
        console.error(error);
        reply.status(500).send({ success: false, message: 'Error fetching feedbacks' });
    }
}

async function getFeedbackById(request, reply) {
    try {
        const id = request.params.id;
        const svc = makeFeedbackService(request.server.prisma);
        const feedback = await svc.getFeedbackById(id);
        reply.send({ success: true, data: feedback });
    } catch (error) {
        console.error(error);
        reply.status(500).send({ success: false, message: 'Error fetching feedback' });
    }
}

async function updateFeedback(request, reply) {
    try {
        const id = request.params.id;
        const data = request.body;
        const svc = makeFeedbackService(request.server.prisma);
        const feedback = await svc.updateFeedback(id, data);
        reply.send({ success: true, data: feedback });
    } catch (error) {
        console.error(error);
        reply.status(500).send({ success: false, message: 'Error updating feedback' });
    }
}

async function deleteFeedback(request, reply) {
    try {
        const id = request.params.id;
        const svc = makeFeedbackService(request.server.prisma);
        const feedback = await svc.deleteFeedback(id);
        reply.send({ success: true, data: feedback });
    } catch (error) {
        console.error(error);
        reply.status(500).send({ success: false, message: 'Error deleting feedback' });
    }
}

module.exports = {
    createFeedback,
    getAllFeedbacks,
    getFeedbackById,
    updateFeedback,
    deleteFeedback
};
