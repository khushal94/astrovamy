const {
  createBannerSchema,
  updateBannerSchema,
} = require('./banner.schema');

const {
  createBannerController,
  getAllBannersController,
  updateBannerController,
  deleteBannerController,
  toggleStatus,
} = require('./banner.controller');

module.exports = async function (fastify) {
  const { authenticate } = fastify;

  fastify.register(async function (f) {
    f.addHook('preHandler', authenticate);
    f.post('/admin/banner', createBannerController);
    f.get('/admin/banner', getAllBannersController);
    f.put('/admin/banner/:id', updateBannerController);
    f.patch('/admin/banner/status/:id', toggleStatus);
    f.delete('/admin/banner/:id', deleteBannerController);
  });

};
