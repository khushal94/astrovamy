// src/shared/upload.js
const fs   = require('fs');
const path = require('path');
const pump = require('util').promisify(require('stream').pipeline);

/**
 * @param {import('fastify').FastifyRequest} req
 * @param {import('fastify').MultipartFile} file
 */
async function saveUpload(req, file) {
  const uploadDir = path.join(__dirname, '../../uploads');
  await fs.promises.mkdir(uploadDir, { recursive: true });

  const filePath = path.join(uploadDir, file.filename);
  await pump(file.file, fs.createWriteStream(filePath));

  return `${req.protocol}://${req.hostname}:${process.env.PORT || 4000}/uploads/${encodeURIComponent(file.filename)}`;
}


async function saveUploadNoPrefix(req, file) {
  const uploadDir = path.join(__dirname, '../../uploads');
  await fs.promises.mkdir(uploadDir, { recursive: true });

  const filePath = path.join(uploadDir, file.filename);
  await pump(file.file, fs.createWriteStream(filePath));

  return `/uploads/${encodeURIComponent(file.filename)}`;
}

async function saveUploadLocation(req, file, dir) {
  const uploadDir = path.join(__dirname, '../../uploads', dir);
  await fs.promises.mkdir(uploadDir, { recursive: true });

  const filePath = path.join(uploadDir, file.filename);
  await pump(file.file, fs.createWriteStream(filePath));

  return `/uploads/${dir}/${encodeURIComponent(file.filename)}`;
}



module.exports = { saveUpload, saveUploadNoPrefix, saveUploadLocation };
