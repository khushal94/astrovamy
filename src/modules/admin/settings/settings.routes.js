const {
    createSetting,
    getAllSettings,
    getSettingById,
    updateSetting,
    deleteSetting
} = require('./settings.controller');

module.exports = async function (fastify, opts) {
    fastify.register(function (f) {
        f.addHook('preHandler', f.authenticate);
        f.post('admin/settings', createSetting);
        f.get('admin/settings', getAllSettings);
        f.get('admin/settings/:id', getSettingById);
        f.put('admin/settings/:id', updateSetting);
        f.delete('admin/settings/:id', deleteSetting);
    });
};
