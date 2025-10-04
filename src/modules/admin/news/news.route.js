const {
  getAllNews,
  getNewsById,
  createNews,
  updateNews,
  deleteNews,
  toggleStatus
} = require('./news.controller');

async function newsRoutes(fastify) {
  fastify.register(function (f) {
    f.addHook('preHandler', f.authenticate);
    f.get('/admin/news', getAllNews);
    f.get('/admin/news/:id', getNewsById);
    f.post('/admin/news', createNews);
    f.put('/admin/news/:id', updateNews);
    f.delete('/admin/news/:id', deleteNews);
    f.patch("/admin/news/:id/toggle", toggleStatus);
  });
}

module.exports = newsRoutes;