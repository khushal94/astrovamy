const { createUserNotification } = require('../../../config/notification/user');
const { PaymentRepository } = require('./payment.repo');
const axios = require('axios');

/**
 * @param {import('@prisma/client').PrismaClient} prisma
 */
function makePaymentService(prisma) {
  const paymentRepo = new PaymentRepository(prisma);

  async function processPayment(userId, amount, provider, txnId, paymentFor) {
    const user = await paymentRepo.getUserById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    // Verify payment with Razorpay
    // commenting out for now
    // const isVerified = await verifyRazorpayPayment(txnId);
    // if (!isVerified) {
    //   throw new Error('Payment not verified with Razorpay');
    // }

    // Update wallet balance
    const updatedBalance = user.walletBalance + amount;

    // Create payment record
    const payment = await paymentRepo.createPayment({
      userId,
      amount,
      status: 'success',
      provider,
      txnId,
      currency: 'INR',
      paymentFor
    });

    // Update user wallet
    await paymentRepo.updateUserWallet(userId, updatedBalance);


    createUserNotification(prisma, {
      userId,
      title: "Wallet recharge successfull!",
      description: "Wallet credited successfully! Available balance: ₹"+updatedBalance,
    });

    return {
      message: 'Payment processed successfully',
      payment,
      walletBalance: updatedBalance
    };
  }



  async function verifyRazorpayPayment(txnId) {
    const key_id = process.env.RAZORPAY_KEY_ID;
    const key_secret = process.env.RAZORPAY_KEY_SECRET;
    const auth = Buffer.from(`${key_id}:${key_secret}`).toString('base64');

    const response = await axios.get(
      `https://api.razorpay.com/v1/payments/${txnId}`,
      {
        headers: {
          Authorization: `Basic ${auth}`
        }
      }
    );
    return response.data.status === 'captured'; // or 'authorized' as per your flow
  }


  return {
    processPayment,
    verifyRazorpayPayment
  };
}


module.exports = {
  makePaymentService
};

