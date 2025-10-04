const { BannerRepository } = require('./banner.repo');
const { AppError } = require('../../../shared/errors');
const { normalizeBooleanField } = require('../../../config/helper');

/**
 * @param {import('@prisma/client').PrismaClient} prisma
 */
function makeBannerService(prisma) {
  const repo = new BannerRepository(prisma);

  async function createBanner(dto, actorId) {
    if (dto?.isActive) {
      normalizeBooleanField(dto, "isActive");
    }
    return repo.create(dto, actorId);
  }

  async function getAllBanners({ page = 1, pageSize = 10 }) {
    return repo.findAll({ page, pageSize });
  }

  async function updateBanner(id, dto, actorId) {
    const banner = await repo.findById(id);
    if (dto?.isActive) {
      normalizeBooleanField(dto, "isActive");
    }
    if (!banner) throw new AppError(404, 'Banner not found');
    return repo.update(id, dto, actorId);
  }

  async function deleteBanner(id) {
    const banner = await repo.findById(id);
    if (!banner) throw new AppError(404, 'Banner not found');
    return repo.delete(id);
  }

   async function toggleBanner(id) {
    const banner = await repo.findById(id);
    if (!banner) {
      throw new Error("Banner not found");
    }

    const updated = await repo.toggleStatus(id, !banner.isActive);
    return updated;
  }

  return {
    createBanner,
    getAllBanners,
    updateBanner,
    deleteBanner,
    toggleBanner
  };
}

module.exports = { makeBannerService };
