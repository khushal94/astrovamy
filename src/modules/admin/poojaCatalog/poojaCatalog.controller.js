const { makePoojaCatalogService } = require('./poojaCatalog.service');
const { success, fail } = require('../../../shared/responses');
const fs = require('fs');
const path = require('path');

async function createPoojaCatalogController(req, reply) {
  try {
    const parts = req.parts();

    let poojaData = {};
    let fileBuffer = null;
    let fileName = null;

    for await (const part of parts) {
      if (part.file) {
        // Handle file upload
        fileBuffer = await part.toBuffer();
        fileName = Date.now() + '-' + part.filename;

        const uploadDir = path.join(__dirname, '../../../uploads');
        if (!fs.existsSync(uploadDir)) {
          fs.mkdirSync(uploadDir, { recursive: true });
        }

        const uploadPath = path.join(uploadDir, fileName);
        fs.writeFileSync(uploadPath, fileBuffer);

        poojaData.imageUrl = `/uploads/${fileName}`;
      } else {
        poojaData[part.fieldname] = part.value;
      }
    }

    // Convert numeric fields
    if (poojaData.basePrice) poojaData.basePrice = parseFloat(poojaData.basePrice);
    if (poojaData.durationDays) poojaData.durationDays = parseInt(poojaData.durationDays);

    if (poojaData.isActive === undefined) poojaData.isActive = true;

    const svc = makePoojaCatalogService(req.server.prisma);
    const pooja = await svc.createPooja(poojaData);

    reply.send(success(pooja, 'Pooja Catalog created successfully'));
  } catch (err) {
    reply.status(500).send(fail(err.message));
  }
}

async function getAllPoojaCatalogController(req, reply) {
  try {
    const svc = makePoojaCatalogService(req.server.prisma);
    const poojas = await svc.getAllPoojaCatalogs();
    reply.send(success(poojas));
  } catch (err) {
    reply.send(fail(err.message));
  }
}

async function updatePoojaCatalogController(req, reply) {
  try {
    const { id } = req.params;
    const svc = makePoojaCatalogService(req.server.prisma);
    const updated = await svc.updatePoojaCatalog(Number(id), req.body);
    reply.send(success(updated, 'Pooja Catalog updated'));
  } catch (err) {
    reply.send(fail(err.message));
  }
}

async function deletePoojaCatalogController(req, reply) {
  try {
    const { id } = req.params;
    const svc = makePoojaCatalogService(req.server.prisma);
    await svc.deletePoojaCatalog(Number(id));
    reply.send(success(null, 'Pooja Catalog deleted'));
  } catch (err) {
    reply.send(fail(err.message));
  }
}

module.exports = {
  createPoojaCatalogController,
  getAllPoojaCatalogController,
  updatePoojaCatalogController,
  deletePoojaCatalogController,
};
