// src/modules/celebrity/celebrity.controller.js
const path   = require('path');
const fs     = require('fs');
const pump   = require('util').promisify(require('stream').pipeline);

const { success }            = require('../../../shared/responses');
const { makeCelebrityService } = require('./celebrity.service');
const { saveUpload }         = require('../../../shared/upload');

async function extractPayload(req) {
  const payload = {};

  for await (const part of req.parts()) {
    if (part.file) {
      payload[`${part.fieldname}Url`] = await saveUpload(req, part);
    } else {
      payload[part.fieldname] = part.value;
    }
  }

  if (typeof payload.isActive === 'string') {
    payload.isActive = payload.isActive === 'true';
  }
  return payload;
}




async function listCelebs(req, reply) {
  const svc  = makeCelebrityService(req.server.prisma);
  const data = await svc.listActive();
  reply.send(success(data));
}

async function listCelebsAdmin(req, reply) {
  const svc  = makeCelebrityService(req.server.prisma);
  const data = await svc.listAdmin(req.query);
  reply.send(success(data));
}

async function createCeleb(req, reply) {
  const svc  = makeCelebrityService(req.server.prisma);
  const data = await extractPayload(req);
  const row  = await svc.create(data);
  reply.code(201).send(success(row, 'Celebrity created'));
}

async function updateCeleb(req, reply) {
  const svc     = makeCelebrityService(req.server.prisma);
  const payload = await extractPayload(req);
  const updated = await svc.update(Number(req.params.id), payload);
  reply.send(success(updated, 'Celebrity updated'));
}

async function removeCeleb(req, reply) {
  const svc = makeCelebrityService(req.server.prisma);
  await svc.remove(Number(req.params.id));
  reply.send(success(null, 'Celebrity deleted'));
}

async function toggleCeleb(req, reply) {
  const svc     = makeCelebrityService(req.server.prisma);
  const updated = await svc.toggleActive(Number(req.params.id), req.body.isActive);
  reply.send(success(updated, 'Celebrity status updated'));
}

module.exports = {
  /* public */
  listCelebs,
  /* admin  */
  listCelebsAdmin,
  createCeleb,
  updateCeleb,
  removeCeleb,
  toggleCeleb,
};
