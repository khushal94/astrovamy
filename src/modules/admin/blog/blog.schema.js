// src/modules/blog/blog.schema.js
const listQuery = {
  type: 'object',
  properties: {
    page:  { type: 'integer', minimum: 1, default: 1 },
    limit: { type: 'integer', minimum: 1, default: 20 },
    sort:  { type: 'string',  enum: ['asc','desc'], default: 'desc' },
  },
};

const toggleBody = {
  body: {
    type: 'object',
    required: ['isPublished'],
    properties: {
      isPublished: { type: 'boolean' },
    },
  },
};

module.exports = { listQuery, toggleBody };
