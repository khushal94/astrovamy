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

  findByPhone(phone) {
    return this.model.findUnique({ where: { phone } });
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


  create(data,) {
    return this.model.create({ data });
  }

  async updateCertification(astrologerIds, isCertified) {
    console.log(astrologerIds, 'astrologerIds');
    return this.model.updateMany({
      where: { id: { in: astrologerIds } },
      data: { isCertified }
    });
  }


  async update(id, data, actorId = 0) {
    console.log('Updating astrologer:', id, data, 'by user:', actorId);

    if (data.isActive) {
      delete data.isActive;
    }
    if (data.phone) {
      delete data.phone;
    }
    const result = await this.model.update({
      where: { id: +id },
      data,
    });
    return result;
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
