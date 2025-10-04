const { makeReviewService } = require('./review.service');


async function createReview(req, reply) {
  try {
    const { astrologerId, byId, rating, comment } = req.body;
    const svc = makeReviewService(req.server.prisma);
    const newReview = await svc.createReview(astrologerId, byId, rating, comment);
    return reply.status(201).send({ success: true, data: newReview });
  } catch (error) {
    return reply.status(400).send({ success: false, message: error.message });
  }
}

async function getAllReviews(req, reply) {
  try {
    const svc = makeReviewService(req.server.prisma);
    const reviews = await svc.getAllReviews();
    return reply.send({ success: true, data: reviews });
  } catch (error) {
    return reply.status(500).send({ success: false, message: error.message });
  }
}

async function getReview(req, reply) {
  try {
    const { id } = req.params;
    const svc = makeReviewService(req.server.prisma);
    const review = await svc.getReviewById(id);
    return reply.send({ success: true, data: review });
  } catch (error) {
    return reply.status(404).send({ success: false, message: error.message });
  }
}

async function deleteReview(req, reply) {
  try {
    const { id } = req.params;
    const svc = makeReviewService(req.server.prisma);
    const deleted = await svc.deleteReview(id);
    return reply.send({ success: true, message: 'Review deleted successfully', data: deleted });
  } catch (error) {
    return reply.status(500).send({ success: false, message: error.message });
  }
}

module.exports = {
  createReview,
  getAllReviews,
  getReview,
  deleteReview
};
