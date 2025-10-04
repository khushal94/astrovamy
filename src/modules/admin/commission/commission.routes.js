const {
    getAllCommissionSettings,
    getCommissionSettingById,
    createCommissionSetting,
    updateCommissionSetting,
    deleteCommissionSetting
} = require('./commission.controller');

async function commissionSettingRoutes(fastify) {

    fastify.register(async function (admin) {
        const { authenticate } = fastify;
        admin.addHook('preHandler', authenticate);

        admin.get('/commission-settings', getAllCommissionSettings);
        admin.get('/commission-settings/:id', getCommissionSettingById);
        admin.post('/commission-settings', createCommissionSetting);
        admin.put('/commission-settings/:id', updateCommissionSetting);
        admin.delete('/commission-settings/:id', deleteCommissionSetting);
    });
}

module.exports = commissionSettingRoutes;