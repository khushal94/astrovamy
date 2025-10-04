// src/modules/admin/admin.routes.js

const {
  registerSchema,
  loginRequestSchema,
  verifyOtpSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  getProfileSchema,
  updateProfileSchema,
  updateAvatarSchema,
  aboutUsSchema,
  updateAboutUsSchema,
  changePasswordSchema,
} = require('./admin.schema');

const {
  registerController,
  loginRequestController,
  verifyOtpController,
  forgotPasswordController,
  resetPasswordController,
  getProfileController,
  updateProfileController,
  updateAvatarController,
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
} = require('./admin.controller');


module.exports = async function (fastify) {
  fastify.post('/admin/auth/register', { schema: registerSchema }, registerController);
  fastify.post('/admin/auth/login', loginRequestController);
  fastify.post('/admin/auth/verify-otp', { schema: verifyOtpSchema }, verifyOtpController);
  fastify.post('/admin/auth/forgot-password', { schema: forgotPasswordSchema }, forgotPasswordController);
  fastify.post('/admin/auth/reset-password', { schema: resetPasswordSchema }, resetPasswordController);
  fastify.get('/admin/about-us', { schema: aboutUsSchema }, aboutUsController);

  fastify.register(function (f) {
    f.addHook('preHandler', f.authenticate);

    f.get('/admin/profile', getProfileSchema, getProfileController);
    f.put('/admin/profile', updateProfileSchema, updateProfileController);
    f.put('/admin/avatar-url', updateAvatarSchema, updateAvatarController);
    f.put('/admin/about-us', { schema: updateAboutUsSchema }, updateAboutUsController);

    f.put('/admin/password', { schema: changePasswordSchema }, changePassword);
    f.get("/admin/list", listAdmins);
    f.post("/admin/user", addAdmin);
    f.put("/admin/user/:id", editAdmin);
    f.delete("/admin/user/:id", deleteAdmin);
    f.post("/admin/role", addRole);
    f.get("/admin/role", listRoles);
    f.put("/admin/role/:id", editRole);

  });
};
