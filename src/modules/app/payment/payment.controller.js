const { makePaymentService } = require('./payment.service');
const { success, fail } = require('../../../shared/responses');

async function createPaymentController(req, reply) {
  try {
    const svc = makePaymentService(req.server.prisma);
    const payment = await svc.processPayment(req.body.userId, req.body.amount, req.body.provider, req.body.txnId, req.body.paymentFor);
    reply.send(success(payment, 'Payment created and wallet updated successfully'));
  } catch (err) {
    reply.send(fail(err.message));
  }
}

module.exports = {
  createPaymentController
};
