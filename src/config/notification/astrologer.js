const firebase = require("../firebase");

async function createAstrologerNotification(prisma, { astrologerId, title, description, fcmToken }) {
  // 1. Save notification in DB
  const notification = await prisma.notification.create({
    data: {
      title,
      description,
      astrologerId,
      for: 'astrologer'
    },
  });

  let token = fcmToken;

  // 2. If token not provided, fetch from user record
  if (!token) {
    const astrologer = await prisma.astrologer.findUnique({
      where: { id: astrologerId },
      select: { fcmToken: true },
    });
    token = astrologer?.fcmToken || null;
  }


  // 3. Send push notification if token exists
  if (token) {
    token = token.trim();
    console.log(token, 'token----------------');

    const message = {
      token, // single device token
      notification: {
        title,
        body: description,
      },
      data: {
        astrologer: String(astrologer),
        notificationId: String(notification.id),
      },
    };
    try {
      await firebase.messaging().send(message);
    } catch (error) {
      console.error("Error sending FCM notification:", error);
    }
  }

  return notification;
}

module.exports = {
  createAstrologerNotification,
};
