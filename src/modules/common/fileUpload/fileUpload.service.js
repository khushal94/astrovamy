/**
 * @param {import('@prisma/client').PrismaClient} prisma
 */
function makeAstrologerService(prisma) {
  const repo = new AstrologerRepository(prisma);






  return {  };

}

module.exports = { makeAstrologerService };

