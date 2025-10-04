// src/modules/user/user.repo.js
const { validateAndParseDate } = require('../../../config/helper');
const { BaseRepository } = require('../../../shared/base.repository');

class QueueRepository extends BaseRepository {
    /**
     * @param {import('@prisma/client').PrismaClient} prisma
     */
    constructor(prisma) {
        super(prisma, 'queue');
        this.prisma = prisma;
    }


    async createQueue(data) {
        return this.model.create({
            data
        });
    }

    async findTodayRequest(userId, requestType) {
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date();
        endOfDay.setHours(23, 59, 59, 999);

        return this.model.findFirst({
            where: {
                userId,
                requestType,
                status: 'sent',
                requestedAt: {
                    gte: startOfDay,
                    lte: endOfDay
                }
            }
        });
    }

    async findAstrologerById(astrologerId) {
        return this.prisma.astrologer.findUnique({
            where: { id: astrologerId }
        });
    }


    async findById(id) {
        return this.prisma.queue.findUnique({ where: { id } });
    }

    async updateStatus(id, status) {
        return this.prisma.queue.update({
            where: { id },
            data: { status:status }
        });
    }

    async findActiveQueues(astrologerId) {
        return this.model.findMany({
            where: {
                astrologerId,
                status: 'sent'
            },
            orderBy: {
                requestedAt: 'asc'
            },
            include: {
                user: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        avatarUrl: true
                    }
                }
            }
        });
    }


    async createKundli(data, userId) {
        let { name, dob, gender, tob, pob, tzOffset, chartJson, lat, long } = data;

        if (dob) {
            dob = validateAndParseDate(dob, "dob");
        }

        // 1. Check if kundli already exists for same user, name & dob
        const existingKundli = await this.prisma.kundliChart.findFirst({
            where: {
                name,
                userId,
                dob: dob
            }
        });

        if (existingKundli) {
            return existingKundli;
        }

        // 2. Create new kundli record
        const kundli = await this.prisma.kundliChart.create({
            data: {
                userId,
                name,
                gender,
                dob: dob,
                tob,
                pob,
                tzOffset,
                chartJson,
                lat,
                long
            }
        });

        return kundli;
    }



}

module.exports = { QueueRepository };