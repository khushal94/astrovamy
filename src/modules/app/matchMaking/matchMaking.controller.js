const { makeMatchMakingService } = require('./matchMaking.service');
const { success, fail } = require('../../../shared/responses');

async function addMatchRequestHandler(req, reply) {
    try {
        const { boyChartId, girlChartId } = req.body;

        if (!boyChartId || !girlChartId) {
            return reply.code(400).send({
                error: true,
                message: "Both boyChartId and girlChartId are required",
                status: 400
            });
        }
        const svc = makeMatchMakingService(req.server.prisma);
        const record = await svc.addMatchRequest(boyChartId, girlChartId);

        return reply.send({
            message: "Match request added successfully",
            recordList: record,
            status: 200
        });
    } catch (error) {
        console.error(error);
        return reply.code(500).send({
            error: true,
            message: error.message || "Internal Server Error",
            status: 500
        });
    }
}

async function getMatchReportHandler(req, reply) {
    try {
        const { male_kundli_id, female_kundli_id } = req.body;

        if (!male_kundli_id || !female_kundli_id) {
            return reply.code(400).send({
                error: true,
                message: "Both male_kundli_id and female_kundli_id are required",
                status: 400
            });
        }
        const svc = makeMatchMakingService(req.server.prisma);
        const result = await svc.getMatchReport(male_kundli_id, female_kundli_id);

        return reply.send({
            message: "Boys and girls matching details fetched successfully",
            recordList: result.recordList,
            girlManglikRpt: result.girlManglikRpt,
            boyManglikRpt: result.boyManglikRpt,
            status: 200
        });
    } catch (error) {
        console.error(error);
        return reply.code(500).send({
            error: true,
            message: error.message || "Internal Server Error",
            status: 500
        });
    }

}

module.exports = { addMatchRequestHandler, getMatchReportHandler };
