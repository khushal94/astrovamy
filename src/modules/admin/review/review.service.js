const { ReviewRepository } = require('./review.repo');

/**
 * @param {import('@prisma/client').PrismaClient} prisma
 */
function makeReviewService(prisma) {
  const reviewRepo = new ReviewRepository(prisma);



  async function getAllReviews({ page, limit }) {
    return reviewRepo.findAll({ page, limit });
  }


  async function getReviewById(id) {
    const review = await reviewRepo.findById(id);
    if (!review) {
      throw new Error('Review not found');
    }
    return review;
  }

 async function deleteReview(id) {
  const deleted = await reviewRepo.delete(id);

  if (!deleted) {
    return { success: false, message: 'Review not found' };
  }

  return { success: true, message: 'Review deleted successfully' };
}

  return {
    getAllReviews,
    getReviewById,
    deleteReview
  };
}

module.exports = { makeReviewService };
