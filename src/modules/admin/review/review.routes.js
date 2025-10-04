const {
  createReview,
  getAllReviews,
  getReview,
  deleteReview
} = require('./review.controller');

async function reviewRoutes(fastify) {

  fastify.register(function (f) {
    f.addHook('preHandler', f.authenticate);
    
    f.get('/admin/reviews', getAllReviews);         // Get all reviews
    f.get('/admin/reviews/:id', getReview);         // Get a specific review by ID
    f.delete('/admin/reviews/:id', deleteReview);   // Delete a review

  });

}

module.exports = reviewRoutes;
