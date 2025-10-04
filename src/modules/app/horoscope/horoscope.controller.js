const {makeHoroscopeService} = require('./horoscope.service');

async function getHoroscopeHandler(request, reply) {
    try {
        const { sign, type } = request.params;

        if (!['daily', 'weekly', 'monthly', 'yearly'].includes(type)) {
            return reply.status(400).send({ error: "Invalid type" });
        }
        const svc = makeHoroscopeService(request.server.prisma);

        const result = await svc.getHoroscope(sign, type);
        return reply.send(result);
    } catch (error) {
        request.log.error(error);
        return reply.status(500).send({ error: "Internal Server Error" });
    }
}

module.exports = {
    getHoroscopeHandler,
};
