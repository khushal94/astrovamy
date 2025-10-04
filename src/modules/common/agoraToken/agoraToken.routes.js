// routes/agoraRoutes.js

async function agoraRoutes(fastify, options) {
  const { generateTokenHandler } = require('./agoraToken.controller');

  fastify.post('/agora/token', generateTokenHandler);
}

module.exports = agoraRoutes;
