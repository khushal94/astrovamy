const { makeSessionService } = require('./session.service');



async function createSessionByQueue(req, res) {
    try {
        const { queueId } = req?.body;
        if (!queueId) {
            return res.send({ success: false, message: "queueId is required" });
        }
        const svc = makeSessionService(req.server.prisma);
        const session = await svc.createSessionByQueue(Number(queueId));

        return res.send({
            success: true,
            message: "Session created successfully from queue",
            data: session,
        });
    } catch (error) {
        return res.status(400).send({
            success: false,
            message: error.message || "Something went wrong",
        });
    }
}

async function endSession(req, res) {
    try {
        if (!req?.body) {
            return res.status(400).send({
                success: false,
                message:"Missing required parameters",
            });
        }
        const { queueId } = req.body;
        if (!queueId) {
            return res.send({ success: false, message: "queueId is required" });
        }
        const svc = makeSessionService(req.server.prisma);
        const session = await svc.endSession(Number(queueId));

        return res.send({
            success: true,
            message: "Session ended successfully, payment deducted & credited",
            data: session,
        });
    } catch (error) {
        return res.status(400).send({
            success: false,
            message: error.message || "Something went wrong",
        });
    }
}

module.exports = { endSession, createSessionByQueue };