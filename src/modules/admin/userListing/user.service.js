const { AppError } = require('../../../shared/errors');
const { UserRepository } = require('./user.repo');

/**
 * @param {import('@prisma/client').PrismaClient} prisma
 */
function makeUserService(prisma) {
  const repo = new UserRepository(prisma);


  async function addUser(dto) {
    const user = await repo.findByPhone(dto.phone);
    if (user) {
      throw new AppError(400, 'User already registered using this phone number');
    }

    const updatePayload = {
      firstName: dto.firstName,
      lastName: dto.lastName,
      email: dto.email,
      phone: dto.phone
    };

    return repo.create(updatePayload);
  }


  async function getUsersService({ page = 1, limit = 10, search = '' }) {
    const skip = (page - 1) * limit;

    let whereCondition = {};
    if (search) {
      whereCondition = {
        OR: [
          { firstName: { contains: search } },
          { phone: { contains: search } },
          { city: { contains: search } }
        ]
      };
    }

    const users = await repo.findMany({
      where: whereCondition,
      orderBy: {
        createdAt: 'desc' // descending order
      },
      skip,
      take: limit,
      select: {
        id: true,
        firstName: true,
        lastName: true,
        phone: true,
        createdAt: true,
        avatarUrl: true,
        walletBalance: true,
        dateOfBirth: true,
        timeOfBirth: true,
        placeOfBirth: true,
        city: true,
        isBlocked: true,
        blockedReason: true,
        email:true
      },
    });

    const totalCount = await prisma.user.count({ where: whereCondition });

    return {
      success: true,
      pagination: {
        page,
        limit,
        total: totalCount,
        totalPages: Math.ceil(totalCount / limit)
      },
      data: users,
    };
  }


  async function updateUserBlockStatus(userId, isBlocked, blockedReason) {
    return await prisma.user.update({
      where: { id: Number(userId) },
      data: { isBlocked: Boolean(isBlocked), blockedReason }
    });
  }

  async function updateUser(dto) {
    return repo.update(dto.id, dto);
  }
  
   async function getUserById(id) {
      return prisma.user.findUnique({
        where: { id: parseInt(id) }, // or use appropriate conversion based on your schema
      });
    }


  return { addUser, getUsersService, updateUserBlockStatus, updateUser, getUserById };

}





module.exports = { makeUserService };
