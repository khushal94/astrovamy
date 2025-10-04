const {
    getPanchangService,
    getKundliViaVedicService,
    getChartKundaliService,
    getAstakvargaKundaliService,
    getAscendantKundaliService,
    getPlanetKundaliService,
    getDashaKundaliService,
    getDoshaKundaliService,
    getBasicKundaliService
}
    = require('./vedicAstroKundli.service');
const { makeKundliService } = require('../kundli/kundli.service');

async function getPanchangController(req, reply) {
    try {
        const { panchangDate, lat, long, tz } = req.body;
        const recordList = await getPanchangService(panchangDate, lat, long, tz);
        reply.send({ recordList, status: 200 });
    } catch (error) {
        reply.status(500).send({ error: true, message: error.message, status: 500 });
    }
}

async function getKundliViaVedicController(req, reply) {
    try {
        const kundliParams = req.body; // expects all required params in body
        const pdfPath = await getKundliViaVedicService(kundliParams);
        reply.send({ pdfPath, status: 200 });
    } catch (error) {
        reply.status(500).send({ error: true, message: error.message, status: 500 });
    }
}

async function getBasicKundaliController(req, reply) {
    try {
        const { id, language } = req.body;
        const svc = makeKundliService(req.server.prisma);
        const kundli = await svc.getKundliById(id);
        console.log('Fetched Kundli:', kundli);
        if (!kundli) {
            return reply.status(404).send({ error: true, message: 'Kundli not found', status: 404 });
        }
        // return null;
        const planetDetails = await getBasicKundaliService(kundli, language);
        reply.send({
            message: "kundli Report Fetched Successfully",
            recordList: kundli,
            planetDetails,
            status: 200,
        });
    } catch (error) {
        reply.status(500).send({ error: true, message: error.message, status: 500 });
    }
}

async function getChartKundaliController(req, reply) {
    try {
        const { id, ...params } = req.body;
        const svc = makeKundliService(req.server.prisma);
        const kundli = await svc.getKundliById(id);
        const chartDetails = await getChartKundaliService(kundli, params);
        reply.send({
            message: "kundli Report Fetched Successfully",
            chartDetails,
            status: 200,
        });
    } catch (error) {
        reply.status(500).send({ error: true, message: error.message, status: 500 });
    }
}

async function getAstakvargaKundaliController(req, reply) {
    try {
        const { id, language } = req.body;
        const svc = makeKundliService(req.server.prisma);
        const kundli = await svc.getKundliById(id);
        const result = await getAstakvargaKundaliService(kundli, language);
        reply.send({
            message: "kundli Report Fetched Successfully",
            ...result,
            status: 200,
        });
    } catch (error) {
        reply.status(500).send({ error: true, message: error.message, status: 500 });
    }
}

async function getAscendantKundaliController(req, reply) {
    try {
        const { id, language } = req.body;
        const svc = makeKundliService(req.server.prisma);
        const kundli = await svc.getKundliById(id);
        const ascendant = await getAscendantKundaliService(kundli, language);
        reply.send({
            message: "kundli Report Fetched Successfully",
            ascendant,
            status: 200,
        });
    } catch (error) {
        reply.status(500).send({ error: true, message: error.message, status: 500 });
    }
}

async function getPlanetKundaliController(req, reply) {
    try {
        const { id, lang, planet } = req.body;
        const svc = makeKundliService(req.server.prisma);
        const kundli = await svc.getKundliById(id);
        const planetReport = await getPlanetKundaliService(kundli, lang, planet);
        reply.send({
            message: "kundli Report Fetched Successfully",
            planetReport,
            status: 200,
        });
    } catch (error) {
        reply.status(500).send({ error: true, message: error.message, status: 500 });
    }
}

async function getDashaKundaliController(req, reply) {
    try {
        const { id, language } = req.body;
        const svc = makeKundliService(req.server.prisma);
        const kundli = await svc.getKundliById(id);
        const result = await getDashaKundaliService(kundli, language);
        reply.send({
            message: "kundli Report Fetched Successfully",
            ...result,
            status: 200,
        });
    } catch (error) {
        reply.status(500).send({ error: true, message: error.message, status: 500 });
    }
}

async function getDoshaKundaliController(req, reply) {
    try {
        const { id, language } = req.body;
        const svc = makeKundliService(req.server.prisma);
        const kundli = await svc.getKundliById(id);
        const result = await getDoshaKundaliService(kundli, language);
        reply.send({
            message: "kundli Report Fetched Successfully",
            ...result,
            status: 200,
        });
    } catch (error) {
        reply.status(500).send({ error: true, message: error.message, status: 500 });
    }
}

module.exports = {
    getPanchangController,
    getKundliViaVedicController,
    getBasicKundaliController,
    getChartKundaliController,
    getAstakvargaKundaliController,
    getAscendantKundaliController,
    getPlanetKundaliController,
    getDashaKundaliController,
    getDoshaKundaliController
};