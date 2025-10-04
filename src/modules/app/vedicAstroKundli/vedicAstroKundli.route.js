
const { getPanchangController,
    getKundliViaVedicController,
    getBasicKundaliController,
    getChartKundaliController,
    getAstakvargaKundaliController,
    getAscendantKundaliController,
    getPlanetKundaliController,
    getDashaKundaliController,
    getDoshaKundaliController
} = require('./vedicAstroKundli.controller');
const { getPanchangSchema } = require('./vedicAstroKundli.schema');

module.exports = async function (fastify) {
    const { authenticate } = fastify;

    fastify.register(
        async function (protectedRoutes) {
            protectedRoutes.addHook('preHandler', authenticate);


            protectedRoutes.post('/kundali/panchang', { schema: getPanchangSchema }, getPanchangController);
            protectedRoutes.post('/kundali/kundli-via-vedic', getKundliViaVedicController);
            protectedRoutes.post('/kundali/basic', getBasicKundaliController);
            protectedRoutes.post('/kundali/chart', getChartKundaliController);
            protectedRoutes.post('/kundali/astakvarga', getAstakvargaKundaliController);
            protectedRoutes.post('/kundali/ascendant', getAscendantKundaliController);
            protectedRoutes.post('/kundali/planet', getPlanetKundaliController);
            protectedRoutes.post('/kundali/dasha', getDashaKundaliController);
            protectedRoutes.post('/kundali/dosha', getDoshaKundaliController);

        });
};




