const firebase = require("../firebase");

async function createUserNotification(prisma, { userId, title, description, fcmToken }) { 
  // 1. Save notification in DB
  const notification = await prisma.notification.create({
    data: {
      title,
      description,
      userId,
      for: 'user'
    },
  });

  let token = fcmToken;

  // 2. If token not provided, fetch from user record
  if (!token) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { fcmToken: true },
    });
    token = user?.fcmToken || null;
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
        userId: String(userId),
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

async function sendRequestAcceptedNotification(prisma, { queueId }) {
  try {
    // Fetch queue with user and astrologer details
    const queue = await prisma.queue.findUnique({
      where: { id: queueId },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            fcmToken: true,
          },
        },
        astrologer: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    if (!queue) {
      console.error(`Queue with id ${queueId} not found`);
      return;
    }

    const userId = queue.user.id;
    const fcmToken = queue.user.fcmToken;
    const astrologerName = `${queue.astrologer.firstName} ${queue.astrologer.lastName}`;

    const title = "Request Accepted";
    const description = `Your request has been accepted by astrologer ${astrologerName}.`;

    // Create user notification
    await createUserNotification(prisma, {
      userId,
      title,
      description,
      fcmToken,
    });

    console.log(`Notification sent to user ${userId} for queue ${queueId}`);
  } catch (error) {
    console.error("Error sending request accepted notification:", error);
  }
}


module.exports = {
  createUserNotification,
  sendRequestAcceptedNotification,
};
