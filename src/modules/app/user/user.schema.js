// src/modules/user/schemas.js

const requestOtpSchema = {
  body: {
    type: 'object',
    required: ['phone'],
    properties: {
      phone: { type: 'string', pattern: '^\\+?[1-9]\\d{1,14}$' },
    },
  },
  response: {
    200: {
      type: 'object',
      required: ['success', 'data', 'message'],
      properties: {
        success: { type: 'boolean' },
        data: {
          type: 'object',
          required: ['phone', 'expiresAt'],
          properties: {
            phone: { type: 'string', pattern: '^\\+?[1-9]\\d{1,14}$' },
            expiresAt: { type: 'string', format: 'date-time' },
          },
        },
        message: { type: 'string' },
      },
    },
  },
};

const verifyOtpSchema = {
  body: {
    type: 'object',
    required: ['phone', 'otp'],
    properties: {
      phone: { type: 'string', pattern: '^\\+?[1-9]\\d{1,14}$' },
      otp: { type: 'string', minLength: 4, maxLength: 6 },
      referCode: { type: 'string', minLength: 1 }
    },
  },
  response: {
    200: {
      type: 'object',
      required: ['success', 'data', 'message'],
      properties: {
        success: { type: 'boolean' },
        data: {
          type: 'object',
          required: ['token', 'userId', 'isFormFilled'],
          properties: {
            token: { type: 'string' },
            userId: { type: 'integer' },
            isFormFilled: { type: 'boolean' },
          },
        },
        message: { type: 'string' },
      },
    },
  },
};


const updateProfileSchema = {
  body: {
    type: 'object',
    additionalProperties: false,
    properties: {
      firstName: { type: 'string', minLength: 1 },
      lastName: { type: 'string' },
      gender: { type: 'string', enum: ['male', 'female', 'other'] },
      dateOfBirth: { type: 'string' },
      timeOfBirth: { type: 'string' },
      placeOfBirth: { type: 'string' },
      email: { type: 'string' },
      currentAddress: { type: 'string' },
      city: { type: 'string' },
      state: { type: 'string' },
      country: { type: 'string' },
      pincode: { type: 'string', minLength: 4, maxLength: 10 },
      languages: { type: 'array', items: { type: 'string', minLength: 2 } },
      notifAstromallChat: { type: 'boolean' },
      notifLiveEvents: { type: 'boolean' },
    },
  },
  response: {
    200: {
      type: 'object',
      required: ['success', 'data', 'message'],
      properties: {
        success: { type: 'boolean' },
        data: {
          type: 'object',
          required: ['id', 'updatedAt'],
          properties: {
            id: { type: 'integer' },
            phone: { type: 'string' },
            email: { type: 'string' },
            firstName: { type: 'string' },
            lastName: { type: 'string' },
            gender: { type: 'string' },
            dateOfBirth: { type: 'string', format: 'date' },
            timeOfBirth: { type: 'string', pattern: '^\\d{2}:\\d{2}$' },
            placeOfBirth: { type: 'string' },
            currentAddress: { type: 'string' },
            city: { type: 'string' },
            state: { type: 'string' },
            country: { type: 'string' },
            pincode: { type: 'string' },
            languages: { type: 'array', items: { type: 'string' } },
            notifAstromallChat: { type: 'boolean' },
            notifLiveEvents: { type: 'boolean' },
            avatarUrl: { type: 'string', format: 'uri' },
            updatedAt: { type: 'string', format: 'date-time' },
          },
        },
        message: { type: 'string' },
      },
    },
  },
};

const updateAvatarSchema = {
  consumes: ['multipart/form-data'],
  response: {
    200: {
      type: 'object',
      required: ['success', 'data', 'message'],
      properties: {
        success: { type: 'boolean' },
        data: {
          type: 'object',
          required: ['avatarUrl'],
          properties: {
            avatarUrl: { type: 'string', format: 'uri' },
          },
        },
        message: { type: 'string' },
      },
    },
  },
};

module.exports = {
  requestOtpSchema,
  verifyOtpSchema,
  updateProfileSchema,
  updateAvatarSchema,
};
