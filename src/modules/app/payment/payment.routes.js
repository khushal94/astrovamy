const { createPaymentController} = require('./payment.controller');
const { createPaymentSchema} = require('./payment.schema');

async function paymentRoutes(fastify) {
  fastify.post('/payment', { schema: createPaymentSchema }, createPaymentController);
}

module.exports = paymentRoutes;
