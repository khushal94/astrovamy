const {
    createSkill,
    getSkills,
    getSkillById,
    getSkillsByType,
    getActiveSkills,
    updateSkill,
    toggleSkillStatus,
    deleteSkill
} = require('./skills.controller');

async function skillsRoutes(fastify) {
    fastify.register(function (f) {
        f.addHook('preHandler', f.authenticate);

        f.get('/admin/skills', getSkills);
        f.get('/admin/skills/:id', getSkillById);
        f.get('/admin/skills/type/:type', getSkillsByType);
        f.get('/admin/skills/active', getActiveSkills);

        f.post('/admin/skills', createSkill);
        f.put('/admin/skills/:id', updateSkill);
        f.patch('/admin/skills/:id/status', toggleSkillStatus);
        f.delete('/admin/skills/:id', deleteSkill);
    });
}

module.exports = skillsRoutes;
