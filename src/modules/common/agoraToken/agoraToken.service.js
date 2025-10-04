// services/agoraService.js

const { RtcTokenBuilder, RtcRole } = require('agora-access-token');

/**
 * @param {import('@prisma/client').PrismaClient} prisma
 */
function makeAgoraService(prisma) {
  const appID = process.env.AGORA_APP_ID;
  const appCertificate = process.env.AGORA_APP_CERTIFICATE;

  if (!appID || !appCertificate) {
    throw new Error('AGORA_APP_ID or AGORA_APP_CERTIFICATE is missing in environment');
  }

  async function generateToken(channelName, uid, role = 'publisher', expireTimeInSeconds = 3600) {
    const currentTimestamp = Math.floor(Date.now() / 1000);
    const privilegeExpireTime = currentTimestamp + expireTimeInSeconds;

    let rtcRole = role === 'publisher' ? RtcRole.PUBLISHER : RtcRole.SUBSCRIBER;

    const token = RtcTokenBuilder.buildTokenWithUid(
      appID,
      appCertificate,
      channelName,
      uid,
      rtcRole,
      privilegeExpireTime
    );

    return {
      token,
      channelName,
      uid,
      expireTimeInSeconds
    };
  }

  return {
    generateToken
  };
}

module.exports = {
  makeAgoraService
};
