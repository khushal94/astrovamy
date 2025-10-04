// routes/stories.routes.js
const {
    createStoryController,
    getStoryByIdController,
    getAllStoriesController,
    updateStoryController,
    deleteStoryController,
} = require('./stories.controller');
const { createStorySchema } = require('./stories.schema');

async function storiesRoutes(fastify, options) {
    fastify.register(function (f) {
        f.addHook('preHandler', f.authenticate);
        f.post('admin/stories', {schema: createStorySchema} , createStoryController);
        f.get('admin/stories/:id', getStoryByIdController);
        f.get('admin/stories', getAllStoriesController);
        f.put('admin/stories/:id', updateStoryController);
        f.delete('admin/stories/:id', deleteStoryController);
    });
}

module.exports = storiesRoutes;
