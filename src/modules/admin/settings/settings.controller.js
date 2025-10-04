const { makeSettingsService } = require('./settings.service');

async function createSetting(req, reply) {
    try {
        const data = req.body;
        const actorId = req.user.id;


        const svc = makeSettingsService(req.server.prisma);
        const existing = await svc.findByName(data.name);
        if (existing) {
            return reply.send({ success: false, message: 'Setting with this name already exists', data: existing });
        }
        const setting = await svc.createSetting(data, actorId);
        reply.send({ success: true, data: setting });
    } catch (error) {
        console.error(error);
        reply.status(500).send({ success: false, message: 'Error creating setting' });
    }
}

async function getAllSettings(req, reply) {
    try {
        const svc = makeSettingsService(req.server.prisma);
        const settings = await svc.getAllSettings();
        reply.send({ success: true, data: settings });
    } catch (error) {
        console.error(error);
        reply.status(500).send({ success: false, message: 'Error fetching settings' });
    }
}

async function getSettingById(req, reply) {
    try {
        const id = req.params.id;
        const svc = makeSettingsService(req.server.prisma);
        const setting = await svc.getSettingById(id);
        reply.send({ success: true, data: setting });
    } catch (error) {
        console.error(error);
        reply.status(500).send({ success: false, message: 'Error fetching setting' });
    }
}

async function updateSetting(req, reply) {
    try {
        const id = req.params.id;
        const data = req.body;
        const svc = makeSettingsService(req.server.prisma);
        const actorId = req.user.id;
        const updatedSetting = await svc.updateSetting(id, data, actorId);
        reply.send({ success: true, data: updatedSetting });
    } catch (error) {
        console.error(error);
        reply.status(500).send({ success: false, message: 'Error updating setting' });
    }
}

async function deleteSetting(req, reply) {
    try {
        const id = req.params.id;
        const svc = makeSettingsService(req.server.prisma);
        const deletedSetting = await svc.deleteSetting(id);
        reply.send({ success: true, data: deletedSetting });
    } catch (error) {
        console.error(error);
        reply.status(500).send({ success: false, message: 'Error deleting setting' });
    }
}

module.exports = {
    createSetting,
    getAllSettings,
    getSettingById,
    updateSetting,
    deleteSetting
};
