  const { uploadFile } = require('./fileUpload.controller');

async function fileUploadRoutes(fastify, options) {

  fastify.post('/file/upload/:location', uploadFile);
}

module.exports = fileUploadRoutes;