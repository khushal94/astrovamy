// src/modules/User/User.controller.js
const { makeUserService, getUsersService } = require('./user.service');
const { success } = require('../../../shared/responses');



async function addUserController(req, reply) {
  const service = makeUserService(req.server.prisma);
  const updated = await service.addUser(req.body);
  reply.send({ success: true, data: updated, message: 'User added successfully' });
}

async function updateUserController(req, reply) {
  const service = makeUserService(req.server.prisma);
  const updated = await service.updateUser(req.body);
  reply.send({ success: true, data: updated, message: 'User updated successfully' });
}

async function getUserByIdController(req, reply) {
  try {
    const service = makeUserService(req.server.prisma);
    const userId = req.params.id; // Assuming ID is passed in the URL as a route param
    const user = await service.getUserById(userId);

    if (!user) {
      return reply.status(404).send({ success: false, message: 'User not found' });
    }

    reply.send({ success: true, data: user, message: 'User details fetched successfully' });
  } catch (error) {
    reply.status(500).send({ success: false, message: 'Internal Server Error', error: error.message });
  }
}


async function getUsersController(request, reply) {
  try {
    const { page, limit, search } = request.query;
    const svc = makeUserService(request.server.prisma);
    const result = await svc.getUsersService({
      page: Number(page) || 1,
      limit: Number(limit) || 10,
      search: search || ''
    });

    return reply.send(result);
  } catch (error) {
    request.log.error(error);
    return reply.status(500).send({ success: false, message: 'Internal Server Error' });
  }
}


async function updateUserBlockStatus(req, reply) {
  try {
    const service = makeUserService(req.server.prisma);
    const { userId, isBlocked, blockedReason } = req.body; // user provides flag (true/false)

    const updatedUser = await service.updateUserBlockStatus(userId, isBlocked, blockedReason);

    reply.send({ 
      success: true, 
      data: { isBlocked: updatedUser.isBlocked, blockedReason: updatedUser.blockedReason }, 
      message: isBlocked ? 'User blocked successfully' : 'User unblocked successfully' 
    });
  } catch (error) {
    reply.code(500).send({ 
      success: false, 
      message: error.message || 'Failed to update block status' 
    });
  }
}



module.exports = {
  addUserController,
  getUsersController,
  updateUserBlockStatus,
  updateUserController,
  getUserByIdController
};
