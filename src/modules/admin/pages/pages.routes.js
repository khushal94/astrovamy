const {
    createPage,
    getAllPages,
    getPageById,
    updatePage,
    deletePage,
    togglePageStatus
} = require('./pages.controller');

async function pageRoutes(fastify, options) {

    fastify.get('/pages', getAllPages);

    fastify.register(function (f) {
        f.addHook('preHandler', f.authenticate);
        f.post('/admin/pages', createPage);
        f.get('/admin/pages/:id', getPageById);
        f.put('/admin/pages/:id', updatePage);
        f.delete('/admin/pages/:id', deletePage);
        f.patch('/admin/pages/:id/toggle', togglePageStatus);
    });
}

module.exports = pageRoutes;
