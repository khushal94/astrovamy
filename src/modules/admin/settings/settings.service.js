const { SettingsRepository } = require('./settings.repo');

/**
 * @param {import('@prisma/client').PrismaClient} prisma
 */
function makeSettingsService(prisma) {

    const settingsRepo = new SettingsRepository(prisma);

    return {
        createSetting: async (data) => {
            return await settingsRepo.create(data);
        },

        findByName: async (name) => {
            return await settingsRepo.findByName(name);
        },

        getAllSettings: async () => {
            return await settingsRepo.findAll();
        },

        getSettingById: async (id) => {
            return await settingsRepo.findById(id);
        },

        updateSetting: async (id, data, actorId) => {
            return await settingsRepo.update(id, data, actorId);
        },

        deleteSetting: async (id) => {
            return await settingsRepo.delete(id);
        }
    };


}

module.exports = { makeSettingsService };