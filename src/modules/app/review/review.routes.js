const {
  createReview,
  getAllReviews,
  getReview,
  deleteReview
} = require('./review.controller');

async function reviewRoutes(fastify) {
  fastify.post('/reviews', createReview);         // Create a new review
  fastify.get('/reviews', getAllReviews);         // Get all reviews
  fastify.get('/reviews/:id', getReview);         // Get a specific review by ID
  fastify.delete('/reviews/:id', deleteReview);   // Delete a review
}

module.exports = reviewRoutes;
