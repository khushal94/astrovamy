// src/modules/astrologer/astrologer.controller.js
const { makeAstrologerService } = require('./astrologer.service');
const { success } = require('../../../shared/responses');

async function requestOtpController(req, reply) {
  const svc = makeAstrologerService(req.server.prisma);
  const result = await svc.sendOtp(req.body.phone);
  reply.send(success(result, 'OTP sent to astrologer'));
}

async function verifyOtpController(req, reply) {
  const svc = makeAstrologerService(req.server.prisma);
  const data = await svc.verifyOtp(req.body);
  reply.send(success(data, 'Astrologer login successful'));
}

async function applyAstrologerController(req, reply) {
  const service = makeAstrologerService(req.server.prisma);
  const updated = await service.applyForAstrologer(req.body.phone, req.body);
  reply.send({ success:true, data:updated, message:'Application saved' });
}

async function verifyApplyOtpController (req, reply) {
  const svc   = makeAstrologerService(req.server.prisma);
  const data  = await svc.verifyOtpForApply(req.body);
  reply.send(success(data, 'OTP verified – continue with /astrologer/apply'));
}

async function getAstrologerByPhone(req, reply) {
  try {
    const { phone } = req.params; // or req.query if you prefer query param
    const svc = makeAstrologerService(req.server.prisma);

    const astrologer = await svc.getAstrologerByPhone(phone);

    if (!astrologer) {
      return reply.status(404).send({
        success: false,
        message: 'Astrologer not found with this phone number',
      });
    }

    reply.send({
      success: true,
      data: astrologer,
    });
  } catch (err) {
    console.error(err);
    reply.status(500).send({
      success: false,
      message: 'Error fetching astrologer details',
    });
  }
}

// for temp purpose only 

async function createAstrologerController(req, reply) {
  try {
    const astrologers = req.body; // Expecting an array of astrologers

    if (!Array.isArray(astrologers) || astrologers.length === 0) {
      return reply.code(400).send({ success: false, message: 'Request body must be a non-empty array' });
    }

    const createdAstrologers = await Promise.all(
      astrologers.map(async (astro) => {
        return req.server.prisma.astrologer.create({
          data: {
            firstName: astro.firstName,
            lastName: astro.lastName,
            email: astro.email,
            phone: astro.phone,
            country: astro.country,
            state: astro.state,
            city: astro.city,
            pincode: astro.pincode,
            gender: astro.gender,
            dateOfBirth: new Date(astro.dateOfBirth),
            dailyContributionHrs: astro.dailyContributionHrs,
            primarySkills: astro.primarySkills,
            languages: astro.languages,
            experienceYrs: astro.experienceYrs,
            worksElsewhere: astro.worksElsewhere,
            interviewTime: astro.interviewTime,
            currentAddress: astro.address,
            longBio: astro.longBio,
            isLive: astro.isLive || false,
            isChatAvailable: astro.isChatAvailable || false,
            isCallAvailable: astro.isCallAvailable || false,
            role: 'astrologer',
            isFormFilled:true
          }
        });
      })
    );

    reply.send({ success: true, message: 'Astrologers created successfully', data: createdAstrologers });
  } catch (error) {
    reply.code(500).send({ success: false, message: error.message });
  }
}

async function updateFcmToken(req, reply) {
  const { fcmToken } = req.body;
  if (!fcmToken) return reply.status(400).send({ success: false, message: "fcmToken is required" });

  const svc = makeUserService(req.server.prisma);
  try {
    const updated = await svc.updateFcmToken(req.user.sub, fcmToken);
    reply.send({ success: true, data: updated, message: "FCM Token updated" });
  } catch (err) {
    console.error(err);
    reply.status(500).send({ success: false, message: "Failed to update FCM Token" });
  }
}





module.exports = {
  requestOtpController,
  verifyOtpController,
  applyAstrologerController,
  verifyApplyOtpController,
  createAstrologerController,
  getAstrologerByPhone,
  updateFcmToken
};
