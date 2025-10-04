const createPaymentSchema = {
  body: {
    type: 'object',
    required: ['userId', 'amount', 'provider', 'txnId', 'paymentFor'],
    properties: {
      userId: { type: 'integer' },
      amount: { type: 'number' },
      provider: { type: 'string' },
      txnId: { type: 'string' },
      paymentFor: { type: 'string' }
    }
  }
};

module.exports = { createPaymentSchema }
