// src/modules/giftSetting/giftSetting.routes.js
const {
  createGift,
  getGifts,
  getGiftById,
  getActiveGifts,
  updateGift,
  toggleGiftStatus,
  deleteGift,
} = require('./gift.controller');

async function giftSettingRoutes(fastify, opts) {
  fastify.register(function (f) {
    f.addHook('preHandler', f.authenticate);
    f.post('/admin/gifts', createGift);          // Create gift
    f.get('/admin/gifts', getGifts);             // Get all gifts
    f.get('/admin/gifts/active', getActiveGifts); // Get active gifts
    f.get('/admin/gifts/:id', getGiftById);      // Get gift by ID
    f.put('/admin/gifts/:id', updateGift);       // Update gift
    f.patch('/admin/gifts/:id/status', toggleGiftStatus); // Toggle active/inactive
    f.delete('/admin/gifts/:id', deleteGift);    // Delete gift
  });
}

module.exports = giftSettingRoutes;
