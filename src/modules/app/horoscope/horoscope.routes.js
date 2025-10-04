
const {
    getHoroscopeHandler,
} = require('./horoscope.controller');

module.exports = async function (fastify) {

  fastify.register(function (f) {
    f.addHook('preHandler', f.authenticate);
    f.get('/horoscope/:sign/:type', getHoroscopeHandler); // type can be DAILY, WEEKLY, MONTHLY
  });
  
};
