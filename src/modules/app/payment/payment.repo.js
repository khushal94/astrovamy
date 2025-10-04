const { BaseRepository } = require('../../../shared/base.repository');

class PaymentRepository extends BaseRepository {
    /**
     * @param {import('@prisma/client').PrismaClient} prisma
     */
    constructor(prisma) {

        console.log(Object.keys(prisma));

        super(prisma, 'payment'); // Table name in Prisma schema
        this.prisma = prisma;
    }


    createPayment(data) {
        return this.model.create({ data });
    }

    getUserById(userId) {
    return this.prisma.user.findUnique({
      where: { id: userId },
    });
  }

    updateUserWallet(userId, newBalance) {
        return this.prisma.user.update({
            where: { id: userId },
            data: {
                walletBalance: newBalance,
                walletUpdatedOn: new Date()
            }
        });
    }





}

module.exports = { PaymentRepository };