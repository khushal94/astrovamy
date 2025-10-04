const { makeCommissionSettingService } = require('./commission.service');

async function getAllCommissionSettings(req, reply) {
    const svc = makeCommissionSettingService(req.server.prisma);
    const result = await svc.listAll({
        page: Number(req.query.page) || 1,
        pageSize: Number(req.query.limit) || 10,
        search: req.query.search || ''
    });
      return reply.send({ success: true, pagination: result.pagination, data: result.data });
}

async function getCommissionSettingById(req, reply) {
    const svc = makeCommissionSettingService(req.server.prisma);
    const result = await svc.getById(req.params.id);
    if (!result) return reply.status(404).send({ message: 'Not found' });
    reply.send(result);
}

async function createCommissionSetting(req, reply) {
    const svc = makeCommissionSettingService(req.server.prisma);
     const userId = req.user?.id; // fetched from token by auth middleware
    const payload = {
        ...req.body,
        addedBy: userId
    };
    const result = await svc.create(payload);
    reply.code(201).send(result);
}

async function updateCommissionSetting(req, reply) {
    const svc = makeCommissionSettingService(req.server.prisma);
      const userId = req.user?.id; // fetched from token by auth middleware
    const payload = {
        ...req.body,
        updatedBy: userId
    };
    const result = await svc.update(req.params.id, payload);
    reply.send(result);
}

async function deleteCommissionSetting(req, reply) {
    const svc = makeCommissionSettingService(req.server.prisma);
    const result = await svc.remove(req.params.id, req.user?.id);
     reply.send(result);
}

module.exports = {
    getAllCommissionSettings,
    getCommissionSettingById,
    createCommissionSetting,
    updateCommissionSetting,
    deleteCommissionSetting
};