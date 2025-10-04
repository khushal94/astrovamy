// controllers/agoraController.js

const { makeAgoraService } = require('./agoraToken.service');

/**
 * @param {import('fastify').FastifyInstance} fastify
 */
async function generateTokenHandler(request, reply) {
  try {
    const { prisma } = request.server;
    const agoraService = makeAgoraService(prisma);

    const { channelName, uid, role, expireTimeInSeconds } = request.body;

    if (!channelName || uid === undefined) {
      return reply.status(400).send({
        message: 'channelName and uid are required',
        status: 400
      });
    }

    const tokenData = await agoraService.generateToken(
      channelName,
      uid,
      role || 'publisher',
      expireTimeInSeconds || 3600
    );

    return reply.send({
      message: 'Agora token generated successfully',
      data: tokenData,
      status: 200
    });
  } catch (error) {
    request.log.error(error);
    return reply.status(500).send({
      message: error.message,
      status: 500
    });
  }
}

module.exports = {
  generateTokenHandler
};
