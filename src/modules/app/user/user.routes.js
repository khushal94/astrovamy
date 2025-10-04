// src/modules/user/user.routes.js
const {
  requestOtpSchema,
  verifyOtpSchema,
  updateProfileSchema,
  updateAvatarSchema
} = require('./user.schema');

const {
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
} = require('./user.controller');

const { fail } = require('../../../shared/responses');

module.exports = async function (fastify) {
  const { authenticate } = fastify;

  fastify.post(
    '/auth/request-otp',
    {
      schema: requestOtpSchema, config: {
        rateLimit: {
          max: 5,
          timeWindow: '1 minute'
        }
      }
    },
    requestOtpController
  );

  fastify.post(
    '/auth/verify-otp',
    {
      schema: verifyOtpSchema, config: {
        rateLimit: {
          max: 5,
          timeWindow: '1 minute'
        }
      }
    },
    verifyOtpController
  );

  fastify.put('/user/firebase-token', updateFcmToken);




  fastify.register(
    async function (protectedRoutes) {
      protectedRoutes.addHook('preHandler', authenticate);

      protectedRoutes.get('/me', getProfileController);

      protectedRoutes.put(
        '/me',
        { schema: updateProfileSchema },
        updateProfileController
      );

      protectedRoutes.put(
        '/me/avatar',
        {
          schema: updateAvatarSchema
        },
        uploadAvatarController
      );


      protectedRoutes.put(
        '/me/notifications',
        {
          schema: {
            body: {
              type: 'object',
              required: ['notifAstromallChat', 'notifLiveEvents'],
              properties: {
                notifAstromallChat: { type: 'boolean' },
                notifLiveEvents: { type: 'boolean' },
              },
            },
          },
        },
        updateNotificationsController
      );

    },

  );



  fastify.register(
    async function (adminRoutes) {
      adminRoutes.addHook('preHandler', authenticate);
      adminRoutes.addHook('preHandler', async (req, reply) => {
        if (req.user.role !== 'admin') {
          return reply.code(403).send(fail('Forbidden'));
        }
      });

      adminRoutes.get(
        '/users',
        {
          schema: {
            querystring: {
              type: 'object',
              properties: {
                page: { type: 'integer', minimum: 1, default: 1 },
                limit: { type: 'integer', minimum: 1, default: 20 },
                role: { type: 'string', enum: ['user', 'astrologer', 'admin'] },
              },
            },
          },
        },
        listUsersController
      );

      adminRoutes.get('/users/:id', getUserByIdController);

      adminRoutes.put(
        '/users/:id',
        { schema: updateProfileSchema },
        updateUserByIdController
      );

      adminRoutes.put('/users/:id/block', blockUserController);
      adminRoutes.put('/users/:id/unblock', unblockUserController);
    },
  );


};
