const {
  applyAstrologerSchema,
} = require('./astrologer.schema');

const {
  addAstrologer,
  getAstrologers,
  toggleAstrologerApproval,
  toggleAstrologerBlock,
  updateAstrologer,
  getAstrologerById,
  updateAstrologerCertification
} = require('./astrologer.controller');

module.exports = async function (fastify) {


  fastify.register(function (f) {
    f.addHook('preHandler', f.authenticate);

    f.post('/admin/astrologer/add', { schema: applyAstrologerSchema }, addAstrologer);
    f.put('/admin/astrologer/update/:id', updateAstrologer);
    f.get('/admin/astrologers', getAstrologers);
    f.post('/admin/astrologer/toggle-approve', toggleAstrologerApproval);
    f.post('/admin/astrologer/toggle-block', toggleAstrologerBlock);
    f.get('/admin/astrologer/:id', getAstrologerById);
    f.put('/admin/astrologer/certify', updateAstrologerCertification);
  });



};
