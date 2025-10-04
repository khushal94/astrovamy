// src/modules/blog/blog.routes.js
const {
  listBlogs,
  getBlog,
  listBlogsAdmin,
  createBlog,
  updateBlog,
  removeBlog,
  toggleBlog,
  getBlogById,
} = require('./blog.controller');
const { listQuery, toggleBody } = require('./blog.schema');
const { fail } = require('../../../shared/responses');

module.exports = async function (fastify) {
  const { authenticate } = fastify;

  fastify.get('/blogs', listBlogs);
  fastify.get('/blogs/:slug', getBlog);
  fastify.get('/blog-byid/:id', getBlogById);

  fastify.register(async function (admin) {
    admin.addHook('preHandler', authenticate);

    admin.get('/admin/blogs', listBlogs);
    admin.post('/blogs', { consumes: ['multipart/form-data'] }, createBlog);
    admin.put('/blogs/:id', { consumes: ['multipart/form-data'] }, updateBlog);
    admin.delete('/blogs/:id', removeBlog);
    admin.put('/blogs/:id/toggle', { schema: toggleBody }, toggleBlog);
  });
};
