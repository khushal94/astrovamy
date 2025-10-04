// src/modules/stories/stories.service.js
const { StoriesRepository } = require('./stories.repo');

/**
 * @param {import('@prisma/client').PrismaClient} prisma
 */


function makeStoryService(prisma) {
    const repo = new StoriesRepository(prisma);

    return {

        async createStory(data, actorId) {
            return await repo.create(data, actorId);
        },

        async getStoryById(id) {
            return await repo.findById(id);
        },

        async getAllStories(query) {
            return await repo.findAll(query);
        },

        async updateStory(id, data, actorId) {
            const existing = await repo.findById(id);
            if (!existing) {
                throw new Error('Story not found');
            }
            return await repo.update(id, data, actorId);
        },

        async deleteStory(id, actorId) {
            const existing = await repo.findById(id);
            if (!existing) {
                throw new Error('Story not found');
            }
            return await repo.delete(id, actorId);
        },

    };
}

module.exports = { makeStoryService };




