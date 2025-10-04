const { makeBannerService } = require('./banner.service');
const { success, fail } = require('../../../shared/responses');
const { extractPayload, extractPayloadLocation } = require('../../../config/helper');

async function createBannerController(req, reply) {
  try {
    const parts = req.parts();

    let bannerData = {};
    let fileBuffer = null;
    let fileName = null;

    for await (const part of parts) {
      if (part.file) {
        // Handle file upload
        fileBuffer = await part.toBuffer();
        fileName = Date.now() + '-' + part.filename;

        // Save file locally (or to S3)
        const fs = require('fs');
        const uploadPath = `./uploads/${fileName}`;
        fs.writeFileSync(uploadPath, fileBuffer);

        // Store file URL for DB (you can make this dynamic with your base URL)
        bannerData.url = `/uploads/${fileName}`;
      } else {
        // Add form fields to bannerData
        bannerData[part.fieldname] = part.value;
      }
    }

    // Convert date fields properly
    if (bannerData.fromDate) bannerData.fromDate = new Date(bannerData.fromDate);
    if (bannerData.toDate) bannerData.toDate = new Date(bannerData.toDate);

    // Default values if not provided
    if (!bannerData.bannerType) bannerData.bannerType = 'astrologer';
    if (!bannerData.location) bannerData.location = '';
    if (bannerData.isActive === undefined) bannerData.isActive = true;

    // Save in DB using service
    const svc = makeBannerService(req.server.prisma);
    const banner = await svc.createBanner(bannerData, req.user.id);

    reply.send(success(banner, 'Banner created successfully'));
  } catch (err) {
    reply.status(500).send(fail(err.message));
  }
}



async function getAllBannersController(req, reply) {
  try {
    const { page, limit } = req.query;
    const svc = makeBannerService(req.server.prisma);
    const banners = await svc.getAllBanners({ page, limit });
    return reply.send({ success: true, pagination: banners.pagination, data: banners.data });
  } catch (error) {
    return reply.status(500).send({ success: false, message: error.message });
  }
}

async function updateBannerController(req, reply) {
  try {
    const { id } = req.params;
    const payload = await extractPayloadLocation(req, 'banner');
    const svc = makeBannerService(req.server.prisma);
    if (payload.fromDate) payload.fromDate = new Date(payload.fromDate);
    if (payload.toDate) payload.toDate = new Date(payload.toDate);
    const updated = await svc.updateBanner(Number(id), payload, req.user.id);
    reply.send(success(updated, 'Banner updated'));
  } catch (err) {
    reply.send(fail(err.message));
  }
}

async function deleteBannerController(req, reply) {
  try {
    const { id } = req.params;
    const svc = makeBannerService(req.server.prisma);
    await svc.deleteBanner(Number(id));
    reply.send(success(null, 'Banner deleted'));
  } catch (err) {
    reply.send(fail(err.message));
  }
}

async function toggleStatus(req, res) {
  try {
    const { id } = req.params;
    const svc = makeBannerService(req.server.prisma);
    const updatedBanner = await svc.toggleBanner(id);

    res.send({
      success: true,
      message: "Banner status updated successfully",
      data: updatedBanner,
    });
  } catch (error) {
    res.send(fail(error.message));

  }
};



module.exports = {
  createBannerController,
  getAllBannersController,
  updateBannerController,
  deleteBannerController,
  toggleStatus
};
