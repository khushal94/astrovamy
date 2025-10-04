const { FeedbackRepository } = require('./feedback.repo');

/**
 * @param {import('@prisma/client').PrismaClient} prisma
 */
function makeFeedbackService(prisma) {
    const feedbackRepo = new FeedbackRepository(prisma);

    return {
        createFeedback: async (data) => await feedbackRepo.create(data),
        async getAllFeedbacks({ page, limit }) {
            return await feedbackRepo.findAll({ page, limit });
        },
        getFeedbackById: async (id) => await feedbackRepo.findById(id),
        updateFeedback: async (id, data) => await feedbackRepo.update(id, data),
        deleteFeedback: async (id) => await feedbackRepo.delete(id)
    };
}

module.exports = { makeFeedbackService };
