
const { makeSkillSettingService } = require('./skills.service');


async function createSkill(req, reply) {
    try {
        const svc = makeSkillSettingService(req.server.prisma);
        const { name, type, isActive = true } = req.body;

        const skill = await svc.create({ name, type, isActive });
        return reply.code(201).send({ success: true, data: skill });
    } catch (err) {
        return reply.code(500).send({ success: false, message: err.message });
    }
}

async function getSkills(req, reply) {
    const svc = makeSkillSettingService(req.server.prisma);
    const page = Number(req.query.page) || 1;
    const pageSize = Number(req.query.limit) || 10;

    const skills = await svc.getAll({ page, pageSize });
   return reply.send({ success: true, pagination: skills.pagination, data: skills.data });
}

async function getSkillById(req, reply) {
    const { id } = req.params;
    const svc = makeSkillSettingService(req.server.prisma);
    const skill = await svc.getById(id);

    if (!skill) return reply.code(404).send({ success: false, message: 'Skill not found' });
    return reply.send({ success: true, data: skill });
}

async function getSkillsByType(req, reply) {
    const { type } = req.params;
    const svc = makeSkillSettingService(req.server.prisma);
    const skills = await svc.getByType(type);
    return reply.send({ success: true, data: skills });
}

async function getActiveSkills(req, reply) {
    const svc = makeSkillSettingService(req.server.prisma);
    const skills = await svc.getActive();
    return reply.send({ success: true, data: skills });
}

async function updateSkill(req, reply) {
    try {
        const { id } = req.params;
        const svc = makeSkillSettingService(req.server.prisma);
        const updated = await svc.update(id, req.body);
        return reply.send({ success: true, data: updated });
    } catch (err) {
        return reply.code(500).send({ success: false, message: err.message });
    }
}

async function toggleSkillStatus(req, reply) {
    try {
        const { id } = req.params;
        const { isActive } = req.body;
        const svc = makeSkillSettingService(req.server.prisma);

        const updated = await svc.toggleStatus(id, isActive);
        return reply.send({ success: true, data: updated });
    } catch (err) {
        return reply.code(500).send({ success: false, message: err.message });
    }
}

async function deleteSkill(req, reply) {
    try {
        const { id } = req.params;
        const svc = makeSkillSettingService(req.server.prisma);
        await svc.delete(id);
        return reply.send({ success: true, message: 'Skill deleted successfully' });
    } catch (err) {
        return reply.code(404).send({ success: false, message: 'Skill not found' });
    }
}


module.exports = {
    createSkill,
    getSkills,
    getSkillById,
    getSkillsByType,
    getActiveSkills,
    updateSkill,
    toggleSkillStatus,
    deleteSkill
};