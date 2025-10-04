// src/modules/astrologer/astrologer.routes.js
const {
  requestOtpSchema,
  verifyOtpSchema,
  applyAstrologerSchema,
} = require('./astrologer.schema');

const {
  requestOtpController,
  verifyOtpController,
  applyAstrologerController,
  verifyApplyOtpController,
  createAstrologerController,
  getAstrologerByPhone,
  updateFcmToken
} = require('./astrologer.controller');

module.exports = async function (fastify) {
  // POST /api/v1/astrologer/auth/request-otp
  fastify.post(
    '/astrologer/auth/request-otp',
    { schema: requestOtpSchema,
        config: {
        rateLimit: {
          max: 5,
          timeWindow: '1 minute'
        }
      }
     },
    requestOtpController
  );

  // POST /api/v1/astrologer/auth/verify-otp
  fastify.post(
    '/astrologer/auth/verify-otp',
    { schema: verifyOtpSchema,
        config: {
        rateLimit: {
          max: 5,
          timeWindow: '1 minute'
        }
      }
     },
    verifyOtpController
  );

  fastify.post(
  '/astrologer/apply/verify-otp',
  { schema: verifyOtpSchema, config:{ rateLimit:{ max:5, timeWindow:'1m' } } },
  verifyApplyOtpController
);

  fastify.post(
  '/astrologer/apply',
  { schema: applyAstrologerSchema },
  applyAstrologerController
);


  fastify.post('/astrologer', createAstrologerController);

  fastify.get('/astrologer/phone/:phone', getAstrologerByPhone);
  fastify.put('/astrologer/firebase-token', updateFcmToken);
};
