const { makeKundliService } = require('./kundli.service');
const { success, fail } = require('../../../shared/responses');

async function createKundliController(req, reply) {
  try {
    const svc = makeKundliService(req.server.prisma);
    const kundli = await svc.createKundli(req.body);
    reply.send(success(kundli, 'Kundli created successfully'));
  } catch (err) {
    reply.send(fail(err.message));
  }
}

async function getKundlisByUserController(req, reply) {
  try {
    const svc = makeKundliService(req.server.prisma);
    const kundlis = await svc.getKundlisByUser(req.params.userId);
    reply.send(success(kundlis, 'Kundlis fetched successfully'));
  } catch (err) {
    reply.send(fail(err.message));
  }
}

async function getKundliByIdController(req, reply) {
  try {
    const svc = makeKundliService(req.server.prisma);
    const kundli = await svc.getKundliById(req.params.id);
    if (!kundli) {
      return reply.send(fail('Kundli not found'));
    }
    reply.send(success(kundli, 'Kundli fetched successfully'));
  } catch (err) {
    reply.send(fail(err.message));
  }
}

async function updateKundliController(req, reply) {
  try {
    const svc = makeKundliService(req.server.prisma);
    const kundli = await svc.updateKundli(req.params.id, req.body);
    if (!kundli) {
      return reply.send(fail('Kundli not found or could not be updated'));
    }
    reply.send(success(kundli, 'Kundli updated successfully'));
  } catch (err) {
    reply.send(fail(err.message));
  }
}

async function deleteKundliController(req, reply) {
  try {
    const svc = makeKundliService(req.server.prisma);
    const kundli = await svc.deleteKundli(req.params.id);
    if (!kundli) {
      return reply.send(fail('Kundli not found or could not be deleted'));
    }
    reply.send(success(null, 'Kundli deleted successfully'));
  } catch (err) {
    reply.send(fail(err.message));
  }
}

module.exports = {
  createKundliController,
  getKundlisByUserController,
  getKundliByIdController,
  updateKundliController,
  deleteKundliController
};
