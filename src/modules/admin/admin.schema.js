// =====================================
// src/modules/admin/admin.schema.js
// =====================================

const {
  updateProfileSchema: userUpdateProfileSchema,
  updateAvatarSchema: userUpdateAvatarSchema
} = require('../app/user/user.schema');
const phoneProp = { type: 'string', pattern: '^\\+?[1-9]\\d{1,14}$' };

const registerSchema = {
  body: {
    type: 'object',
    required: ['phone', 'password', 'name', 'email'],
    additionalProperties: false,
    properties: {
      phone: phoneProp,
      password: { type: 'string', minLength: 6 },
      name: { type: 'string', minLength: 1 },
      email: { type: 'string', minLength: 1 },
    }
  },
  response: {
    200: {
      type: 'object',
      required: ['success', 'message'],
      properties: {
        success: { type: 'boolean' },
        message: { type: 'string' }
      }
    }
  }
};

const loginRequestSchema = {
  body: {
    type: 'object',
    required: ['email', 'password'],
    additionalProperties: false,
    properties: {
      email: { type: 'string', minLength: 1 },
      password: { type: 'string', minLength: 6 }
    }
  },
  response: {
    200: {
      type: 'object',
      required: ['success', 'data', 'message'],
      properties: {
        success: { type: 'boolean' },
        data: {
          type: 'object',
          required: ['token', 'user'],
          properties: {
            token: { type: 'string' },
            user: {
              type: 'object',
              required: ['id', 'name', 'email', 'role', 'lastLogin'],
              properties: {
                id: { type: 'integer' },
                name: { type: 'string' },
                email: { type: 'string' },
                role: { type: 'string' },
                lastLogin: { type: 'string', format: 'date-time' }
              }
            }
          }
        },
        message: { type: 'string' }
      }
    }
  }
};


const verifyOtpSchema = {
  body: {
    type: 'object',
    required: ['phone', 'otp'],
    additionalProperties: false,
    properties: {
      phone: phoneProp,
      otp: { type: 'string', minLength: 4, maxLength: 6 }
    }
  },
  response: {
    200: {
      type: 'object',
      required: ['success', 'data', 'message'],
      properties: {
        success: { type: 'boolean' },
        data: {
          type: 'object',
          required: ['token', 'userId'],
          properties: {
            token: { type: 'string' },
            userId: { type: 'integer' }
          }
        },
        message: { type: 'string' }
      }
    }
  }
};

const forgotPasswordSchema = {
  body: {
    type: 'object',
    required: ['phone'],
    additionalProperties: false,
    properties: {
      phone: phoneProp
    }
  },
  response: loginRequestSchema.response
};

const resetPasswordSchema = {
  body: {
    type: 'object',
    required: ['phone', 'otp', 'newPassword'],
    additionalProperties: false,
    properties: {
      phone: phoneProp,
      otp: { type: 'string', minLength: 4, maxLength: 6 },
      newPassword: { type: 'string', minLength: 6 }
    }
  },
  response: {
    200: {
      type: 'object',
      required: ['success', 'message'],
      properties: {
        success: { type: 'boolean' },
        message: { type: 'string' }
      }
    }
  }
};

const changePasswordSchema = {
  body: {
    type: 'object',
    required: ['oldPassword', 'newPassword', 'adminId'],
    properties: {
      oldPassword: { type: 'string' },
      newPassword: { type: 'string', minLength: 6 },
      adminId: { type: 'integer' }
    }
  }
};

const getProfileSchema = {
  response: userUpdateProfileSchema.response
};

const updateProfileSchema = userUpdateProfileSchema;

const updateAvatarSchema = userUpdateAvatarSchema;

const aboutUsSchema = {
  response: {
    200: {
      type: 'object',
      required: ['success', 'data'],
      properties: {
        success: { type: 'boolean' },
        data: {
          type: 'object',
          required: [
            'hero', 'about', 'mission', 'vision',
            'values', 'team', 'testimonials'
          ],
          properties: {
            hero: {
              type: 'object',
              required: ['title', 'subtitle', 'backgroundImageUrl'],
              properties: {
                title: { type: 'string' },
                subtitle: { type: 'string' },
                backgroundImageUrl: { type: 'string', format: 'uri' }
              }
            },
            about: {
              type: 'object',
              required: ['heading', 'text'],
              properties: {
                heading: { type: 'string' },
                text: { type: 'string' }
              }
            },
            mission: {
              type: 'object',
              required: ['heading', 'text'],
              properties: {
                heading: { type: 'string' },
                text: { type: 'string' }
              }
            },
            vision: {
              type: 'object',
              required: ['heading', 'text'],
              properties: {
                heading: { type: 'string' },
                text: { type: 'string' }
              }
            },
            values: {
              type: 'array',
              items: {
                type: 'object',
                required: ['iconUrl', 'title', 'description'],
                properties: {
                  iconUrl: { type: 'string', format: 'uri' },
                  title: { type: 'string' },
                  description: { type: 'string' }
                }
              }
            },
            team: {
              type: 'array',
              items: {
                type: 'object',
                required: ['name', 'role', 'photoUrl', 'bio'],
                properties: {
                  name: { type: 'string' },
                  role: { type: 'string' },
                  photoUrl: { type: 'string', format: 'uri' },
                  bio: { type: 'string' }
                }
              }
            },
            testimonials: {
              type: 'array',
              items: {
                type: 'object',
                required: ['user', 'rating', 'comment'],
                properties: {
                  user: { type: 'string' },
                  rating: { type: 'integer', minimum: 1, maximum: 5 },
                  comment: { type: 'string' }
                }
              }
            }
          }
        }
      }
    }
  }
};

const updateAboutUsSchema = {
  body: aboutUsSchema.response[200].properties.data,
  response: aboutUsSchema.response
};

module.exports = {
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
  changePasswordSchema
};