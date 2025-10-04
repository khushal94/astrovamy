const {
  addUserController,
  getUsersController,
  updateUserBlockStatus,
  updateUserController,
  getUserByIdController
} = require('./user.controller');

module.exports = async function (fastify) {


  fastify.register(function (f) {
    f.addHook('preHandler', f.authenticate);

    f.post('/admin/user/add', addUserController);
    f.put('/admin/user/update', updateUserController);
    f.get('/admin/users', getUsersController);
    f.patch('/admin/user/block', updateUserBlockStatus);
    f.get('/user/:id', getUserByIdController);


  });



};
