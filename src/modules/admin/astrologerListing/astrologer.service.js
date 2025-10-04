const { AppError } = require('../../../shared/errors');
const { AstrologerRepository } = require('./astrologer.repo');
const { approveEmail } = require('../../../config/email');
const { accountApproved } = require('../../../config/messages');
const { createAstrologerNotification } = require('../../../config/notification/astrologer');

/**
 * @param {import('@prisma/client').PrismaClient} prisma
 */
function makeAstrologerService(prisma) {
  const repo = new AstrologerRepository(prisma);


  async function addAstrologer(dto) {
    const user = await repo.findByPhone(dto.phone);
    if (user) {
      throw new AppError(400, 'Astrologer already registered using this phone number');
    }


    const updatePayload = {
      firstName: dto.firstName,
      lastName: dto.lastName,
      email: dto.email,
      country: dto.country,
      state: dto.state,
      city: dto.city,
      pincode: dto.pincode,
      gender: dto.gender,
      dateOfBirth: new Date(dto.dateOfBirth),
      dailyContributionHrs: dto.dailyContributionHrs,
      primarySkills: dto.primarySkills,
      languages: dto.languages,
      experienceYrs: dto.experienceYrs,
      worksElsewhere: dto.worksElsewhere,
      interviewTime: dto.interviewTime,
      currentAddress: dto.address,
      longBio: dto.longBio,
      phone: dto.phone
    };

    return repo.create(updatePayload);
  }

  async function updateAstrologer(id, dto, actorId) {
    return repo.update(id, dto, actorId);
  }





  async function getAstrologersService({ page = 1, limit = 10, search = '', isBlocked, isApproved, from, to, topCategory }) {
    const skip = (page - 1) * limit;

    let whereCondition = {};

    // Search filter
    if (search) {
      whereCondition.OR = [
        { firstName: { contains: search } },
        { phone: { contains: search } },
        { city: { contains: search } }
      ];
    }

    // Add isBlocked filter if provided
    if (typeof isBlocked === 'boolean') {
      whereCondition.isBlocked = isBlocked;
    }

    // Add isApproved filter if provided
    if (typeof isApproved === 'boolean') {
      whereCondition.isApproved = isApproved;
    }

    // Add createdAt date range filter if provided
    if (from || to) {
      whereCondition.createdAt = {};
      if (from) whereCondition.createdAt.gte = new Date(from);
      if (to) whereCondition.createdAt.lte = new Date(to);
    }

    // Add topCategory filter if provided
    if (topCategory) {
      whereCondition.topCategory = { equals: topCategory };
    }

    const astrologers = await repo.findMany({
      where: whereCondition,
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
      select: {
        id: true,
        firstName: true,
        lastName: true,
        phone: true,
        email: true,
        isApproved: true,
        isBlocked: true,
        createdAt: true,
        avatarUrl: true,
        callBookings: true,
        chatBookings: true,
        gender: true,
        topCategory: true,
        blockedReason: true
      }
    });

    const totalCount = await prisma.astrologer.count({ where: whereCondition });

    return {
      success: true,
      pagination: {
        page,
        limit,
        total: totalCount,
        totalPages: Math.ceil(totalCount / limit)
      },
      data: astrologers
    };
  }




  async function toggleAstrologerApproval(astrologerId) {
    const astrologer = await prisma.astrologer.findUnique({
      where: { id: astrologerId }
    });

    if (!astrologer) {
      return { success: false, message: 'Astrologer not found' };
    }

    const newStatus = !astrologer.isApproved;

    const updatedAstrologer = await prisma.astrologer.update({
      where: { id: astrologerId },
      data: { isApproved: newStatus }
    });

    if (updatedAstrologer.email && newStatus == true) {
      approveEmail(updatedAstrologer.email, updatedAstrologer.firstName || 'Astrologer');

      createAstrologerNotification(prisma, {
        astrologerId,
        title: "Congratulations! Account Approved",
        description: accountApproved,
        fcmToken: astrologer?.fcmToken
      });
    }

    return {
      success: true,
      message: newStatus ? 'Astrologer approved' : 'Astrologer disapproved',
      data: {
        id: updatedAstrologer.id,
        firstName: updatedAstrologer.firstName,
        email: updatedAstrologer.email,
        isApproved: updatedAstrologer.isApproved
      }
    };
  }



  async function toggleAstrologerBlockStatus(astrologerId, blockedReason) {
    // Find astrologer
    const astrologer = await prisma.astrologer.findUnique({
      where: { id: Number(astrologerId) },
    });

    if (!astrologer) {
      return { success: false, message: 'Astrologer not found' };
    }

    let reason = blockedReason;
    if (astrologer.isBlocked == true) {
      reason = null;
    }

    // Toggle status
    const updatedAstrologer = await prisma.astrologer.update({
      where: { id: Number(astrologerId) },
      data: { isBlocked: !astrologer.isBlocked, blockedReason: reason },
    });

    return {
      success: true,
      message: `Astrologer ${updatedAstrologer.isBlocked ? 'blocked' : 'unblocked'} successfully`,
      data: {
        id: updatedAstrologer.id,
        firstName: updatedAstrologer.firstName,
        email: updatedAstrologer.email,
        isBlocked: updatedAstrologer.isBlocked,
        blockedReason: updatedAstrologer.blockedReason
      }
    };
  }


  async function getAstrologerByIdService(prisma, id) {
    const astrologerId = Number(id);

    // Step 1: Get astrologer
    const astrologer = await prisma.astrologer.findUnique({
      where: { id: astrologerId }
    });

    if (!astrologer) {
      return null;
    }

    // Step 2: Get reviews for this astrologer
    const reviews = await prisma.review.findMany({
      where: { astrologerId: astrologerId },
      orderBy: { createdAt: 'desc' },
      include: {
        by: {
          select: { id: true, firstName: true, lastName: true } // include reviewer details
        }
      }
    });



    return {
      ...astrologer,
      reviews,
    };
  }



  async function updateAstrologerCertification(astrologerIds, isCertified) {
    return await repo.updateCertification(astrologerIds, isCertified);
  }






  return {
    addAstrologer,
    getAstrologersService,
    toggleAstrologerApproval,
    toggleAstrologerBlockStatus,
    updateAstrologer,
    getAstrologerByIdService,
    updateAstrologerCertification
  };

}





module.exports = { makeAstrologerService };
