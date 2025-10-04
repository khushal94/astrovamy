const { makeReviewService } = require('./review.service');



async function getAllReviews(req, reply) {
  try {
    const { page, limit } = req.query;
    const svc = makeReviewService(req.server.prisma);
    const reviews = await svc.getAllReviews({ page, limit });
    return reply.send({ success: true, pagination: reviews.pagination, data: reviews.data });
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

    const result = await svc.deleteReview(id);

    if (!result.success) {
      return reply.status(404).send(result); 
    }

    return reply.send(result); 
  } catch (error) {
    req.log.error(error);
    return reply.status(500).send({ success: false, message: 'Internal Server Error' });
  }
}


module.exports = {
  getAllReviews,
  getReview,
  deleteReview
};
