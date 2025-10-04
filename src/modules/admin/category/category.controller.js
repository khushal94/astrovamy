const { extractPayloadLocation } = require('../../../config/helper');
const { makeCategoryService } = require('./category.service');

async function getAllCategories(req, reply) {
  const svc = makeCategoryService(req.server.prisma);
  const page = Number(req.query.page) || 1;
  const pageSize = Number(req.query.limit) || 10;

  const categories = await svc.getAll({ page, pageSize });
  return reply.send({ success: true, pagination: categories.pagination, data: categories.data });
}

async function getCategoryById(req, reply) {
  const { id } = req.params;
  const svc = makeCategoryService(req.server.prisma);
  const category = await svc.getById(id);

  if (!category) {
    return reply.status(404).send({ success: false, message: 'Category not found' });
  }
  return reply.send({ success: true, data: category });
}

async function createCategory(req, reply) {

  const payload = await extractPayloadLocation(req, 'categories');

  if (!payload.name) {
    return reply.code(400).send({
      success: false,
      message: "Category name is required"
    });
  }
  const actorId = req.user?.id || 0; // get from auth token if available
  const svc = makeCategoryService(req.server.prisma);
  const category = await svc.create(payload, actorId);

  return reply.status(201).send({
    success: true,
    data: category
  });
}

async function updateCategory(req, reply) {
  const { id } = req.params;
  const svc = makeCategoryService(req.server.prisma);

  try {
    const payload = await extractPayloadLocation(req, 'categories');
    const actorId = req.user?.id || 0;
    const category = await svc.update(id, payload, actorId);

    if (!category) {
      return reply.code(404).send({
        success: false,
        message: 'Category not found'
      });
    }

    return reply.send({ success: true, data: category });
  } catch (error) {
    req.log.error(error);
    return reply
      .status(500)
      .send({ success: false, message: 'Error updating category', error: error.message });
  }
}

async function deleteCategory(req, reply) {
  const { id } = req.params;
  const actorId = req.user?.id || 0;
  const svc = makeCategoryService(req.server.prisma);

  try {
    await svc.deleteCategory(id, actorId);
    return reply.send({ success: true, message: 'Category deleted successfully' });
  } catch (error) {
    return reply.status(404).send({ success: false, message: 'Category not found' });
  }
}

async function updateCategoryStatus(req, reply) {
  const { id } = req.params;
  const { isActive } = req.body; // user passes flag true/false
  const svc = makeCategoryService(req.server.prisma);

  try {
    if (typeof isActive === 'undefined') {
      return reply.code(400).send({
        success: false,
        message: 'isActive flag is required',
      });
    }

    const category = await svc.update(id, { isActive });

    if (!category) {
      return reply.code(404).send({ success: false, message: 'Category not found' });
    }

    return reply.send({
      success: true,
      message: `Category status updated to ${isActive ? 'Active' : 'Inactive'}`,
      data: category,
    });
  } catch (error) {
    req.log.error(error);
    return reply.status(500).send({
      success: false,
      message: 'Error updating category status',
      error: error.message,
    });
  }
}


module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
  updateCategoryStatus
};
