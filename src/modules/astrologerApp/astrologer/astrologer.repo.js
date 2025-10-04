// src/modules/user/user.repo.js
const { BaseRepository } = require('../../../shared/base.repository');

class AstrologerRepository extends BaseRepository {
  /**
   * @param {import('@prisma/client').PrismaClient} prisma
   */
  constructor(prisma) {
    super(prisma, 'astrologer');
    this.prisma = prisma;
  }

  findByMobile(phone) {

    const data = this.model.findUnique({ where: { phone } });
    console.log(data);
    return data;
  }

  setOtp(id, hash, expiresAt) {
    return this.update(id, { otpHash: hash, otpExpiresAt: expiresAt });
  }

  clearOtp(id) {
    return this.update(id, { otpHash: null, otpExpiresAt: null });
  }

  verifyPhone(id) {
    return this.update(id, { isPhoneVerified: true });
  }

  findByRole(role) {
    return this.findMany({ where: { role } });
  }

  blockUser(id) {
    return this.update(id, { isBlocked: true });
  }

  unblockUser(id) {
    return this.update(id, { isBlocked: false });
  }

  updateNotifications(id, { notifAstromallChat, notifLiveEvents }) {
    return this.update(id, { notifAstromallChat, notifLiveEvents });
  }

  updateProfile(id, payload) {
    return this.update(id, payload);
  }

  updateFcmToken(astrologerId, fcmToken) {
    console.log(astrologerId, 'astrologerId');
    return this.model.update({
      where: { id: astrologerId },
      data: { fcmToken },
    });
  }


  async findByPhone(phone) {
    return this.model.findFirst({
      where: { phone },
      select: {
        phone: true,
        isBlocked: true,
        isApproved: true,
        isFormFilled: true,
        firstName: true,
        lastName: true,
      },
    });
  }


  //   findByReferCode(code) {
  //     return this.model.findUnique({ where: { referCode: code } });
  //   }

  //   findByReferCode(code) {
  //     return this.model.findUnique({ where: { referCode: code } });
  //   }

  //   findReferralForUser(userId) {
  //     return this.prisma.referral.findUnique({ where: { referredId: userId } });
  //   }

  //   createReferral(referrerId, referredId) {
  //     return this.prisma.referral.create({
  //       data: { referrerId, referredId }
  //     });
  //   }

  /**
   * @param {object} filter
   * @param {{ page?: number, limit?: number, sort?: 'asc' | 'desc' }} opts
   */
  async paginate(filter = {}, { page = 1, limit = 20, sort = 'desc' } = {}) {
    const skip = (page - 1) * limit;
    const total = await this.count(filter);
    const data = await this.findMany({
      where: filter,
      skip,
      take: limit,
      orderBy: { createdAt: sort },
    });
    return { total, page, limit, data };
  }
}

module.exports = { AstrologerRepository };
