const {
    createFeedback,
    getAllFeedbacks,
    getFeedbackById,
    updateFeedback,
    deleteFeedback
} = require('./feedback.controller');
const { createFeedbackSchema } = require('./feedback.schema');

module.exports = async function (fastify, opts) {
    fastify.register(function (f) {
        f.addHook('preHandler', f.authenticate);
        f.post('/feedback', { schema: createFeedbackSchema }, createFeedback);
        f.get('admin/feedback', getAllFeedbacks);
        f.get('/feedback/:id', getFeedbackById);
        f.put('/feedback/:id', updateFeedback);
        f.delete('/feedback/:id', deleteFeedback);
    });
};
