// src/modules/astrologer/astrologer.controller.js
const { makeAstrologerService, getAstrologersService } = require('./astrologer.service');
const { success } = require('../../../shared/responses');
const { extractPayloadLocation } = require('../../../config/helper');



async function addAstrologer(req, reply) {
  const service = makeAstrologerService(req.server.prisma);
  const updated = await service.addAstrologer(req.body);
  reply.send({ success: true, data: updated, message: 'Astrologer added successfully' });
}

async function updateAstrologer(req, reply) {
  const id = Number(req.params.id); // Extract and convert to number
  if (isNaN(id)) {
    return reply.status(400).send({ error: 'Invalid ID format' });
  }
  const service = makeAstrologerService(req.server.prisma);
  const actorId = req.user?.id || 0; // get from token
  const updated = await service.updateAstrologer(id, req.body, actorId);
  reply.send({ success: true, data: updated, message: 'Astrologer updated successfully' });
}






async function getAstrologers(request, reply) {
  try {
    const { page, limit, search, isBlocked, isApproved, topCategory,
      from,
      to } = request.query;

    const svc = makeAstrologerService(request.server.prisma);
    const result = await svc.getAstrologersService({
      page: Number(page) || 1,
      limit: Number(limit) || 10,
      search: search || '',
      isBlocked: isBlocked !== undefined ? isBlocked === 'true' : undefined,
      isApproved: isApproved !== undefined ? isApproved === 'true' : undefined,
      topCategory: topCategory || undefined,
      from: from || undefined,
      to: to || undefined
    });

    return reply.send(result);
  } catch (error) {
    request.log.error(error);
    return reply.status(500).send({ success: false, message: 'Internal Server Error' });
  }
}



async function toggleAstrologerApproval(request, reply) {
  try {
    const { astrologerId } = request.body;

    if (!astrologerId) {
      return reply.status(400).send({ success: false, message: 'astrologerId is required' });
    }
    const svc = makeAstrologerService(request.server.prisma);
    const result = await svc.toggleAstrologerApproval(astrologerId);

    return reply.send(result);
  } catch (error) {
    request.log.error(error);
    return reply.status(500).send({ success: false, message: 'Internal Server Error' });
  }
}

async function toggleAstrologerBlock(request, reply) {
  try {
    const { astrologerId, blockedReason } = request.body;

    if (!astrologerId) {
      return reply.status(400).send({ success: false, message: 'astrologerId is required' });
    }

    const svc = makeAstrologerService(request.server.prisma);
    const result = await svc.toggleAstrologerBlockStatus(astrologerId, blockedReason);

    return reply.send(result);
  } catch (error) {
    request.log.error(error);
    return reply.status(500).send({ success: false, message: 'Internal Server Error' });
  }
}


async function getAstrologerById(req, reply) {
  const { id } = req.params;

  // Validate ID is a number
  if (isNaN(id)) {
    return reply.status(400).send({
      success: false,
      message: 'Invalid ID format'
    });
  }
  const svc = makeAstrologerService(req.server.prisma);
  const astrologer = await svc.getAstrologerByIdService(req.server.prisma, id);

  if (!astrologer) {
    return reply.status(404).send({
      success: false,
      message: 'Astrologer not found'
    });
  }

  return reply.send({
    success: true,
    data: astrologer
  });
}



async function updateAstrologerCertification(request, reply) {
  try {

    if (!request?.body) {
      return reply.status(400).send({
        success: false,
        message: "Payload should not be empty"
      });
    }

    const { astrologerIds, isCertified } = request?.body;

    if (!Array.isArray(astrologerIds) || astrologerIds.length === 0) {
      return reply.status(400).send({
        success: false,
        message: "astrologerIds must be a non-empty array"
      });
    }

    if (!astrologerIds.every(id => typeof id === "number" && !isNaN(id))) {
      return reply.status(400).send({
        success: false,
        message: "All astrologerIds must be valid numbers"
      });
    }

    if (typeof isCertified !== "boolean") {
      return reply.status(400).send({
        success: false,
        message: "isCertified flag must be true or false"
      });
    }

    const svc = makeAstrologerService(request.server.prisma);
    const result = await svc.updateAstrologerCertification(astrologerIds, isCertified);

    return reply.send({
      success: true,
      message: `Astrologers certification updated to ${isCertified}`,
      data: result
    });
  } catch (error) {
    request.log.error(error);
    return reply.status(500).send({ success: false, message: "Internal Server Error" });
  }
}





module.exports = {

  addAstrologer,
  getAstrologers,
  toggleAstrologerApproval,
  toggleAstrologerBlock,
  updateAstrologer,
  getAstrologerById,
  updateAstrologerCertification
};
