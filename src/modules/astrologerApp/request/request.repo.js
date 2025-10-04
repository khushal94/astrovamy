const { BaseRepository } = require('../../../shared/base.repository');

class RequestRepository extends BaseRepository {
    /**
     * @param {import('@prisma/client').PrismaClient} prisma
     */
    constructor(prisma) {
        super(prisma, 'request');
        this.prisma = prisma;
    }

    async getAstrologer(astrologerId) {
        return this.prisma.astrologer.findUnique({
            where: { id: astrologerId },
            select: {
                firstName: true,
                lastName: true,
                isChatAvailable: true,
                isCallAvailable: true,
                earnings: true,
                withdraw: true,
            },
        });
    }

    async getRequestCounts(astrologerId) {
        const [chatRequest, videoRequest, callRequest, reportRequest] = await Promise.all([
            this.prisma.queue.count({ where: { astrologerId, requestType: "chat", status: "sent" } }),
            this.prisma.queue.count({ where: { astrologerId, requestType: "video", status: "sent" } }),
            this.prisma.queue.count({ where: { astrologerId, requestType: "voice", status: "sent" } }),
            this.prisma.queue.count({ where: { astrologerId, requestType: "report", status: "sent" } }),
        ]);

        return { chatRequest, videoRequest, callRequest, reportRequest };
    }


    async getQueueList(astrologerId, type, page, limit) {
        const offset = (page - 1) * limit;

        let typeFilter = {};
        if (type === "call") {
            typeFilter = { requestType: { in: ["voice", "video"] } };
        } else if (type === "chat") {
            typeFilter = { requestType: "chat" };
        }
        console.log(typeFilter, 'typeFilter');
        const [rows, total] = await Promise.all([

            this.prisma.queue.findMany({
                where: { ...typeFilter, status: 'sent', astrologerId: astrologerId }, // only pending requests
                skip: offset,
                take: limit,
                include: {
                    user: {
                        select: { id: true, firstName: true, lastName: true, avatarUrl: true }
                    },
                    //kundli: true
                },
                orderBy: { requestedAt: "asc" }
            }),
            this.prisma.queue.count({
                where: { ...typeFilter, status: 'sent' }
            })
        ]);

        return {
            rows,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        };
    }

    async getPayments(page, limit, astrologerId) {
        const skip = (page - 1) * limit;

        const sessions = await this.prisma.session.findMany({
            skip,
            take: limit,
            where: {
                astrologerId: astrologerId,
            },
            orderBy: {
                startedAt: 'desc',
            },
            include: {
                user: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                    },
                },
            },
        });

        const total = await this.prisma.session.count({
            where: {
                astrologerId: astrologerId,
            },
        });

        return { sessions, total };
    }




}

module.exports = { RequestRepository };