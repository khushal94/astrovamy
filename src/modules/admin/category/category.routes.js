const {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory,
    updateCategoryStatus,
} = require('./category.controller');

const {
    createCategorySchema
} = require('./category.schema');

async function categoryRoutes(fastify) {
    fastify.register(function (f) {
        f.addHook('preHandler', f.authenticate);

        f.get('/admin/categories', getAllCategories);
        f.get('/admin/categories/:id', getCategoryById);
        f.post('/admin/categories', createCategory);
        f.put('/admin/categories/:id', updateCategory);
        f.patch('/admin/categories/:id/status', updateCategoryStatus);
        f.delete('/admin/categories/:id', deleteCategory);
    });
}

module.exports = categoryRoutes;
