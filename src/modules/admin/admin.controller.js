const { extractPayload, extractPayloadLocation } = require('../../config/helper');
const { success, fail } = require('../../shared/responses');
const { makeAdminService } = require('./admin.service');

async function registerController(req, reply) {
  try {
    const svc = makeAdminService(req.server.prisma);
    console.log(`[DEBUG][ADMIN] Registering admin with` + JSON.stringify(req.body));
    await svc.register(req.body);

    reply.send(success(null, 'Admin registered'));
  } catch (err) {
    reply.send(fail(err.message));
  }
}

async function loginRequestController(req, reply) {
  const svc = makeAdminService(req.server.prisma);
  const data = await svc.requestLogin(req.body);
  reply.send(success(data, 'Admin logged in successfully'));
}

async function verifyOtpController(req, reply) {
  const svc = makeAdminService(req.server.prisma);
  const data = await svc.verifyOtp(req.body);
  reply.send(success(data, 'Admin login successful'));
}

async function getProfileController(req, reply) {
  try {
    const svc = makeAdminService(req.server.prisma);
    const user = await svc.getProfile(req.user.sub);
    reply.send(success(user));
  } catch (err) {
    reply.send(fail(err.message));
  }
}

async function updateProfileController(req, reply) {
  try {
    const svc = makeAdminService(req.server.prisma);
    const updated = await svc.updateProfile(req.user.sub, req.body);
    reply.send(success(updated, 'Profile updated'));
  } catch (err) {
    reply.send(fail(err.message));
  }
}

async function updateAvatarController(req, reply) {
  try {
    const svc = makeAdminService(req.server.prisma);
    const { avatarUrl } = req.body;
    const data = await svc.updateAvatar(req.user.sub, avatarUrl);
    reply.send(success(data, 'Avatar updated'));
  } catch (err) {
    reply.send(fail(err.message));
  }
}

async function forgotPasswordController(req, reply) {
  try {
    const svc = makeAdminService(req.server.prisma);
    const data = await svc.requestPasswordResetOtp(req.body);
    reply.send(success(data, 'OTP sent for password reset'));
  } catch (err) {
    reply.send(fail(err.message));
  }
}

async function resetPasswordController(req, reply) {
  try {
    const svc = makeAdminService(req.server.prisma);
    await svc.resetPasswordByOtp(req.body);
    reply.send(success(null, 'Password has been reset'));
  } catch (err) {
    reply.send(fail(err.message));
  }
}

async function aboutUsController(req, reply) {
  try {
    const svc = makeAdminService(req.server.prisma);
    const data = await svc.getAboutUs();
    reply.send(success(data));
  } catch (err) {
    reply.send(fail(err.message));
  }
}

async function updateAboutUsController(req, reply) {
  try {
    const svc = makeAdminService(req.server.prisma);
    await svc.updateAboutUs(req.body);
    reply.send(success(null, 'About Us updated'));
  } catch (err) {
    reply.send(fail(err.message));
  }
}


async function changePassword(req, reply) {
  try {

    const svc = makeAdminService(req.server.prisma);
    await svc.changePassword(req.body);

    return reply.send({ success: true, message: 'Password updated successfully' });
  } catch (error) {
    return reply.status(error.statusCode || 500).send({
      success: false,
      message: error.message || 'Something went wrong'
    });
  }
}

async function listAdmins(req, res) {
  try {
    const { page = 1, limit = 10 } = req.query;

    const service = makeAdminService(req.server.prisma);
    const result = await service.listAdmins(page, limit);

    return res.send({ success: true, data: result.data, pagination: result.pagination });
  } catch (err) {
    return res.status(500).send({ success: false, message: err.message });
  }
}

async function addAdmin(req, res) {
  try {
    const svc = makeAdminService(req.server.prisma);
    const payload = await extractPayload(req);
    const actorId = req.user?.id;
    const newAdmin = await svc.addAdmin(payload, actorId);
    return res.send({
      success: true,
      message: "Admin created successfully",
      data: newAdmin,
    });
  } catch (error) {
    return res.status(400).send({
      success: false,
      message: error.message,
    });
  }
};

async function editAdmin(req, res) {
  try {
    const { id } = req.params;
    const svc = makeAdminService(req.server.prisma);
    const payload = await extractPayloadLocation(req, 'admin');
    const actorId = req.user?.id;
    const updatedAdmin = await svc.editAdmin(id, payload, actorId);
    return res.send({
      success: true,
      message: "Admin updated successfully",
      data: updatedAdmin,
    });
  } catch (error) {
    return res.status(400).send({
      success: false,
      message: error.message,
    });
  }
};

async function deleteAdmin(req, res) {
  try {
    const { id } = req.params;
    const service = makeAdminService(req.server.prisma);

    await service.deleteAdmin(Number(id));
    return res.send({ success: true, message: "Admin deleted successfully" });
  } catch (err) {
    return res.status(err.status || 500).send({ success: false, message: err.message });
  }
}

async function addRole(req, res) {
  try {
    const data = req.body;
    const service = makeAdminService(req.server.prisma);
    const role = await service.addRole(data);
    return res.send({ success: true, data: role });
  } catch (err) {
    return res.status(400).send({ success: false, message: err.message });
  }
}

async function editRole(req, res) {
  try {
    const { id } = req.params;
    const data = req.body;
    const service = makeAdminService(req.server.prisma);
    const role = await service.editRole(Number(id), data);
    return res.send({ success: true, data: role });
  } catch (err) {
    return res.status(400).send({ success: false, message: err.message });
  }
}

async function listRoles(req, res) {
  try {
    const service = makeAdminService(req.server.prisma);
    const roles = await service.listRoles();
    return res.send({ success: true, data: roles });
  } catch (err) {
    return res.status(500).send({ success: false, message: err.message });
  }
}




module.exports = {
  registerController,
  loginRequestController,
  verifyOtpController,
  getProfileController,
  updateProfileController,
  updateAvatarController,
  forgotPasswordController,
  resetPasswordController,
  aboutUsController,
  updateAboutUsController,
  changePassword,
  addAdmin,
  editAdmin,
  addRole,
  editRole,
  listRoles,
  listAdmins,
  deleteAdmin
};