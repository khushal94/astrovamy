const { ReviewRepository } = require('./review.repo');

/**
 * @param {import('@prisma/client').PrismaClient} prisma
 */
function makeReviewService(prisma) {
  const reviewRepo = new ReviewRepository(prisma);

async function createReview(astrologerId, byId, rating, comment) {
  if (!astrologerId || !byId || !rating) {
    throw new Error('astrologerId, byId, and rating are required');
  }

  // Step 1: Create review
  const newReview = await reviewRepo.create({
    astrologerId,
    byId,
    rating,
    comment: comment || null
  });

  // Step 2: Get all reviews for this astrologer
  const allReviews = await reviewRepo.findAll({ astrologerId });

  // Step 3: Calculate average rating
  const totalRating = allReviews.reduce((sum, r) => sum + r.rating, 0);
  const avgRating = (totalRating / allReviews.length).toFixed(1); // one decimal place

  // Step 4: Update astrologer rating
  await prisma.astrologer.update({
    where: { id: astrologerId },
    data: { rating: parseFloat(avgRating) }
  });

  return { newReview, updatedRating: avgRating };
}


  async function getAllReviews(filter = {}) {
    return reviewRepo.findAll(filter);
  }

  async function getReviewById(id) {
    const review = await reviewRepo.findById(id);
    if (!review) {
      throw new Error('Review not found');
    }
    return review;
  }

  async function deleteReview(id) {
    return reviewRepo.delete(id);
  }

  return {
    createReview,
    getAllReviews,
    getReviewById,
    deleteReview
  };
}

module.exports = { makeReviewService };
