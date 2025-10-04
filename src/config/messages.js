module.exports = {
  wallet: {
    credit: (amount, balance) =>
      `Wallet credited ₹${amount}. New balance: ₹${balance}.`,

    debit: (amount, balance) =>
      `Wallet debited ₹${amount}. Remaining balance: ₹${balance}.`,

    update: (balance) =>
      `Your wallet has been updated. Current balance: ₹${balance}.`,

     accountApproved: () =>
      "Your account has been approved. You can now start attending user requests.",
  },
};