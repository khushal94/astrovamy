const createBannerSchema = {
  body: {
    type: 'object',
    required: ['url', 'location', 'fromDate', 'toDate', 'bannerType'],
    additionalProperties: false,
    properties: {
      url:        { type: 'string', minLength: 1 },
      location:   { type: 'string', minLength: 1 },
      fromDate:   { type: 'string', format: 'date-time' },
      toDate:     { type: 'string', format: 'date-time' },
      bannerType: { type: 'string', minLength: 1 },
      isActive:   { type: 'boolean' } // optional, defaults to true
    }
  }
};

const updateBannerSchema = {
  body: {
    type: 'object',
    additionalProperties: false,
    properties: {
      url:        { type: 'string', minLength: 1 },
      location:   { type: 'string', minLength: 1 },
      fromDate:   { type: 'string', format: 'date-time' },
      toDate:     { type: 'string', format: 'date-time' },
      bannerType: { type: 'string', minLength: 1 },
      isActive:   { type: 'boolean' }
    }
  }
};

module.exports = {
  createBannerSchema,
  updateBannerSchema
};
