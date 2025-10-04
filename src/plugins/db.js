const fp = require('fastify-plugin');
const { PrismaClient } = require('../generated/prisma');

module.exports = fp(async function (fastify) {
  const prisma = new PrismaClient();
  fastify.decorate('prisma', prisma);

  fastify.addHook('onClose', async () => {
    await prisma.$disconnect();
  });
});
