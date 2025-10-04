// src/modules/celebrity/celebrity.schema.js
const listQuery = {
  type: 'object',
  properties: {
    page:  { type: 'integer', minimum: 1, default: 1 },
    limit: { type: 'integer', minimum: 1, default: 20 },
  },
};

const toggleBody = {
  body: {
    type: 'object',
    required: ['isActive'],
    properties: { isActive: { type: 'boolean' } },
  },
};

module.exports = { listQuery, toggleBody };
