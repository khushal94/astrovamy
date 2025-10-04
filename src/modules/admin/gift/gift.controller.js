// src/modules/giftSetting/giftSetting.controller.js
const { makeGiftSettingService } = require('./gift.service');
const { extractPayloadLocation } = require('../../../config/helper');

async function createGift(req, reply) {
    try {
        // Extract payload + handle file upload into "gifts" folder
        const payload = await extractPayloadLocation(req, 'gifts');

        if (!payload.name) {
            return reply.code(400).send({
                success: false,
                message: "Gift name is required",
            });
        }

        if (!payload.amount) {
            return reply.code(400).send({
                success: false,
                message: "Gift amount is required",
            });
        }

        const svc = makeGiftSettingService(req.server.prisma);

        // 🔍 Check if gift already exists with same name
        const existingGift = await svc.getByName(payload.name);
        if (existingGift) {
            return reply.code(400).send({
                success: false,
                message: "Gift with this name already exists",
            });
        }

        const gift = await svc.create(payload);

        return reply.status(201).send({
            success: true,
            data: gift,
        });
    } catch (err) {
        return reply.code(500).send({
            success: false,
            message: err.message || "Error creating gift",
        });
    }
}


async function getGifts(req, reply) {
    try {
        const svc = makeGiftSettingService(req.server.prisma);
        const page = Number(req.query.page) || 1;
        const pageSize = Number(req.query.limit) || 10;
        const gifts = await svc.findAll({ page, pageSize });

        return reply.send({ success: true, pagination: gifts.pagination, data: gifts.data });
    } catch (err) {
        return reply.code(500).send({ success: false, message: err.message });
    }
}

async function getGiftById(req, reply) {
    try {
        const svc = makeGiftSettingService(req.server.prisma);
        const gift = await svc.findById(req.params.id);
        if (!gift) {
            return reply.code(404).send({ success: false, message: "Gift not found" });
        }
        return reply.send({ success: true, data: gift });
    } catch (err) {
        return reply.code(500).send({ success: false, message: err.message });
    }
}

async function getActiveGifts(req, reply) {
    try {
        const svc = makeGiftSettingService(req.server.prisma);
        const gifts = await svc.findActive();
        return reply.send({ success: true, data: gifts });
    } catch (err) {
        return reply.code(500).send({ success: false, message: err.message });
    }
}

async function updateGift(req, reply) {
    try {
        const svc = makeGiftSettingService(req.server.prisma);

        // Extract form-data payload (handles file upload in "gifts" folder)
        const payload = await extractPayloadLocation(req, 'gifts');

        const { name, amount, isActive } = payload;
        const updateData = { name, amount, isActive };

        // Only update image if provided
        if (payload.imageUrl) {
            updateData.imageUrl = payload.imageUrl;
        }

        const updated = await svc.update(req.params.id, updateData);

        return reply.send({ success: true, data: updated });
    } catch (err) {
        return reply.code(500).send({
            success: false,
            message: err.message || "Error updating gift",
        });
    }
}

async function toggleGiftStatus(req, reply) {
    try {
        const svc = makeGiftSettingService(req.server.prisma);
        const { isActive } = req.body;

        const updated = await svc.toggleStatus(req.params.id, isActive);
        return reply.send({ success: true, data: updated });
    } catch (err) {
        return reply.code(500).send({ success: false, message: err.message });
    }
}

async function deleteGift(req, reply) {
    try {
        const svc = makeGiftSettingService(req.server.prisma);
        await svc.delete(req.params.id);
        return reply.send({ success: true, message: "Gift deleted successfully" });
    } catch (err) {
        return reply.code(500).send({ success: false, message: err.message });
    }
}

module.exports = {
    createGift,
    getGifts,
    getGiftById,
    getActiveGifts,
    updateGift,
    toggleGiftStatus,
    deleteGift,
};
