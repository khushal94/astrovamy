// src/modules/kundli/kundli.schema.js

const createKundliSchema = {
  body: {
    type: 'object',
    required: ['name', 'dob', 'pob', 'tob', 'userId', 'tzOffset'],
    properties: {
      name: { type: 'string' },
      dob: { type: 'string', format: 'date-time' },
      pob: { type: 'string' },
      tob: { type: 'string' },
      userId: { type: 'integer' },
      tzOffset: { type: 'integer' }
    }
  }
};

const getKundliSchema = {
  params: {
    type: 'object',
    required: ['id'],
    properties: {
      id: { type: 'integer' }
    }
  }
};

const updateKundliSchema = {
  body: {
    type: 'object',
    properties: {
      name: { type: 'string' },
      dob: { type: 'string', format: 'date-time' },
      pob_string: { type: 'string' }
    }
  }
};

const deleteKundliSchema = {
  params: {
    type: 'object',
    required: ['id'],
    properties: {
      id: { type: 'string' }
    }
  }
};

const searchKundliSchema = {
  querystring: {
    type: 'object',
    properties: {
      keyword: { type: 'string' }
    }
  }
};

module.exports = {
  createKundliSchema,
  getKundliSchema,
  updateKundliSchema,
  deleteKundliSchema,
  searchKundliSchema
};
