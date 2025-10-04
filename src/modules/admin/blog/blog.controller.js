// src/modules/blog/blog.controller.js
const { success, fail }   = require('../../../shared/responses');
const { makeBlogService } = require('./blog.service');
const { saveUpload, saveUploadNoPrefix }      = require('../../../shared/upload');

async function extractPayload(req) {
  const payload = {};
  for await (const part of req.parts()) {
    if (part.file) {
      const url = await saveUploadNoPrefix(req, part);
      payload[`${part.fieldname}Image`] = url;
    } else {
      payload[part.fieldname] = part.value;
    }
  }
  if (typeof payload.isPublished === 'string') {
    payload.isPublished = payload.isPublished === 'true';
  }
  return payload;
}

async function listBlogs(req, reply) {
   try {
    const { page, limit } = req.query;
    const svc = makeBlogService(req.server.prisma);
    const blogs = await svc.listAll({ page, limit });
    return reply.send({ success: true, pagination: blogs.pagination, data: blogs.data });
  } catch (error) {
    return reply.status(500).send({ success: false, message: error.message });
  }
}

async function getBlog(req, reply) {
  const svc  = makeBlogService(req.server.prisma);
  const data = await svc.getBySlug(req.params.slug);
  reply.send(success(data));
}

async function getBlogById(req, reply) {
  const svc  = makeBlogService(req.server.prisma);
  const data = await svc.getById(Number(req.params.id));
  reply.send(success(data));
}

async function listBlogsAdmin(req, reply) {
  const svc  = makeBlogService(req.server.prisma);
  const data = await svc.listAll(req.query);
  reply.send(success(data));
}

async function createBlog(req, reply) {
  const svc     = makeBlogService(req.server.prisma);
  const payload = await extractPayload(req);
  console.log(req.user?.id, 'req.user.sub');
   payload.addedById = req.user?.id;  

  const row = await svc.create(payload);
  reply.code(201).send(success(row, 'Blog created'));
}

async function updateBlog(req, reply) {
  const svc     = makeBlogService(req.server.prisma);
  const payload = await extractPayload(req);

  payload.updatedById = req.user?.id;  

  const updated = await svc.update(Number(req.params.id), payload);
  reply.send(success(updated, 'Blog updated'));
}

async function removeBlog(req, reply) {
  const svc = makeBlogService(req.server.prisma);
  await svc.remove(Number(req.params.id));
  reply.send(success(null, 'Blog deleted'));
}

async function toggleBlog(req, reply) {
  const svc = makeBlogService(req.server.prisma);
  const id  = Number(req.params.id);

  const isPublished = req.body.isPublished === true;

  const payload = {
    isDraft:     !isPublished,
    publishedAt: isPublished ? new Date() : null,
  };

  const updated = await svc.update(id, payload, req.user?.id);
  reply.send(success(updated, 'Blog publication status updated'));
}

module.exports = {
  listBlogs,
  getBlog,
  listBlogsAdmin,
  createBlog,
  updateBlog,
  removeBlog,
  toggleBlog,
  getBlogById
};
