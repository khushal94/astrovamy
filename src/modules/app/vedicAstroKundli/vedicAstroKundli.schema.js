const getPanchangSchema = {
  body: {
    type: 'object',
    required: ['panchangDate'],
    additionalProperties: false,
    properties: {
      panchangDate: { type: 'string', pattern: '^\\d{4}-\\d{2}-\\d{2}$|^\\d{2}/\\d{2}/\\d{4}$' }, // YYYY-MM-DD or DD/MM/YYYY
      lat: { type: 'string', pattern: '^-?\\d{1,2}\\.\\d+$' },  // optional, valid latitude format
      long: { type: 'string', pattern: '^-?\\d{1,3}\\.\\d+$' }, // optional, valid longitude format
      tz: { type: 'string', pattern: '^-?\\d+(\\.\\d+)?$' }     // optional, numeric timezone
    }
  }
};

module.exports = {
  getPanchangSchema
};
