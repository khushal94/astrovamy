// src/modules/user/user.controller.js

const { makeUserService } = require('./user.service');
const { success } = require('../../../shared/responses');
const fs   = require('fs');
const path = require('path');
const pump = require('util').promisify(require('stream').pipeline);

async function requestOtpController(req, reply) {
  const svc = makeUserService(req.server.prisma);
  const result = await svc.sendOtp(req.body.phone);
  reply.send(success(result, 'OTP sent'));
}

async function verifyOtpController(req, reply) {
  const svc = makeUserService(req.server.prisma);
  const data = await svc.verifyOtp(req.body);
  reply.send(success(data, 'Login successful'));
}

async function getProfileController(req, reply) {
  const svc = makeUserService(req.server.prisma);
  const user = await svc.getUserById(req.user.sub);
  reply.send(success(user));
}

async function updateProfileController(req, reply) {
  const svc = makeUserService(req.server.prisma);
  const updated = await svc.updateProfile(req.user.sub, req.body);
  reply.send(success(updated, 'Profile updated'));
}

async function updateNotificationsController(req, reply) {
  const svc = makeUserService(req.server.prisma);
  const updated = await svc.updateNotifications(req.user.sub, req.body);
  reply.send(success(updated, 'Notifications  '));
}

async function listUsersController(req, reply) {
  const svc = makeUserService(req.server.prisma);
  const result = await svc.listUsers(req.query);
  reply.send(success(result));
}

async function getUserByIdController(req, reply) {
  const svc = makeUserService(req.server.prisma);
  const user = await svc.getUserById(Number(req.params.id));
  reply.send(success(user));
}

async function updateUserByIdController(req, reply) {
  const svc = makeUserService(req.server.prisma);
  const updated = await svc.updateUserById(Number(req.params.id), req.body);
  reply.send(success(updated, 'User updated'));
}

async function blockUserController(req, reply) {
  const svc = makeUserService(req.server.prisma);
  const updated = await svc.blockUser(Number(req.params.id));
  reply.send(success(updated, 'User blocked'));
}

async function unblockUserController(req, reply) {
  const svc = makeUserService(req.server.prisma);
  const updated = await svc.unblockUser(Number(req.params.id));
  reply.send(success(updated, 'User unblocked'));
}

async function uploadAvatarController(req, reply) {
  const svc = makeUserService(req.server.prisma);

  const data = await req.file(); 
  const uploadDir = path.join(__dirname, '../../../uploads');
  await fs.promises.mkdir(uploadDir, { recursive: true });

  const filePath = path.join(uploadDir, data.filename);
  await pump(data.file, fs.createWriteStream(filePath));

  const url = `/uploads/${encodeURIComponent(data.filename)}`;

  const updated = await svc.updateAvatar(req.user.sub, url);
  reply.send(success({ avatarUrl: url }, 'Avatar updated'));
}

async function updateFcmToken(req, reply) {
  const { fcmToken, userId } = req.body;
  if (!fcmToken) return reply.status(400).send({ success: false, message: "fcmToken is required" });

  const svc = makeUserService(req.server.prisma);
  try {
    const updated = await svc.updateFcmToken(Number(userId), fcmToken);
    reply.send({ success: true, data: updated, message: "FCM Token updated" });
  } catch (err) {
    console.error(err);
    reply.status(500).send({ success: false, message: "Failed to update FCM Token" });
  }
}


module.exports = {
  requestOtpController,
  verifyOtpController,
  getProfileController,
  updateProfileController,
  updateNotificationsController,
  listUsersController,
  getUserByIdController,
  updateUserByIdController,
  blockUserController,
  unblockUserController,
  uploadAvatarController,
  updateFcmToken
};
