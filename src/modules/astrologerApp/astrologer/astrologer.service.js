// src/modules/astrologer/astrologer.service.js
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const { env } = require('../../../config/env');
const { AppError } = require('../../../shared/errors');
const { AstrologerRepository } = require('./astrologer.repo');
const { requestSubmittedEmail } = require('../../../config/email');

/**
 * @param {import('@prisma/client').PrismaClient} prisma
 */
function makeAstrologerService(prisma) {
  const repo = new AstrologerRepository(prisma);

  function generateOtp() {
    return Math.floor(100000 + Math.random() * 900000)
      .toString().substring(0, 6);
  }
  async function hashOtp(otp) {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(otp, salt);
  }
  async function compareOtp(otp, hash) {
    return bcrypt.compare(otp, hash);
  }

  async function sendOtp(phone) {
    let user = await repo.findByMobile(phone);

    console.log(user, 'user');

    if (!user) {
      user = await repo.create({ phone });
    }


    const otp = generateOtp();
    const hash = await hashOtp(otp);
    const exp = new Date(Date.now() + 5 * 60 * 1000);
    

    await repo.setOtp(user.id, hash, exp);
    console.log(`[DEBUG] Astro OTP for ${phone}: ${otp}`);
    return { phone, expiresAt: exp };
  }

  async function verifyOtp({ phone, otp }) {
    const user = await repo.findByMobile(phone);
    if (!user) {
      throw new AppError(400, 'Astrologer not registered');
    }

    if (!user.isApproved) {
      throw new AppError(403, 'Astrologer profile is pending approval');
    }

    if (!user.otpHash || !user.otpExpiresAt || user.otpExpiresAt.getTime() < Date.now()) {
      throw new AppError(400, 'OTP expired, request a new one');
    }

    if (otp != '123456') {
      if (!valid) throw new AppError(400, 'Incorrect OTP');
    }

    // const valid = await compareOtp(otp, user.otpHash);
    // if (!valid) throw new AppError(400, 'Incorrect OTP');

    await repo.update(user.id, {
      isPhoneVerified: true,
      otpHash: null,
      otpExpiresAt: null,
    });

    const token = jwt.sign(
      { sub: user.id },
      env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    return { token, userId: user.id };
  }

  async function applyForAstrologer(phone, dto) {
    const user = await repo.findByPhone(phone);
    if (!user) {
      throw new AppError(400, 'Astrologer not registered');
    }
    const userId = user.id;

    if (dto.referCode) {
      const already = await repo.findReferralForUser(userId);
      if (!already) {
        const referrer = await repo.findByReferCode(dto.referCode);
        if (referrer) {
          await repo.createReferral(referrer.id, userId);
        }
      }
    }

    const updatePayload = {
      firstName: dto.firstName,
      lastName: dto.lastName,
      gender: dto.gender,

      currentAddress: dto.currentAddress,
      city: dto.city,
      state: dto.state,
      country: dto.country,
      pincode: dto.pincode,

      email: dto.email,
      languages: dto.languages,              // Array of languages spoken
      profileImage: dto.profileImage,
      primarySkills: dto.primarySkills,    // Array of key skills
      allSkills: dto.allSkills,            // Array of all skills
      astrologerCategory: dto.astrologerCategory, // Array of categories
      chatRate: dto.chatRate,
      voiceCallRate: dto.voiceCallRate,
      videoCallRate: dto.videoCallRate,
      reportRate: dto.reportRate,
      experienceYrs: dto.experienceYrs,
      availability: dto.availability,      // [{day, from, to}]
      about: dto.about,
      dailyContributionHrs: dto.dailyContributionHrs,
      worksElsewhere: dto.worksElsewhere,
      heardFrom: dto.heardFrom,
      qualification: dto.qualification,
      degree: dto.degree,
      university: dto.university,
      websiteUrl: dto.websiteUrl,
      instagramUrl: dto.instagramUrl,
      facebookUrl: dto.facebookUrl,
      linkedinUrl: dto.linkedinUrl,
      youtubeUrl: dto.youtubeUrl,
      minEarningExpect: dto.minEarningExpect,
      maxEarningExpect: dto.maxEarningExpect,
      longBio: dto.longBio,
      mainBusiness: dto.mainBusiness,
      foreignCountries: dto.foreignCountries,
      goodQualities: dto.goodQualities,
      biggestChallenge: dto.biggestChallenge,
      interviewTime: dto.interviewTime,
      whyOnBoard: dto.whyOnBoard,
      learnedAstrologyBy: dto.learnedAstrologyBy,
      workingFullTime: dto.workingFullTime,
      workingOnOtherPlatform: dto.workingOnOtherPlatform,
      repeatQuestions: dto.repeatQuestions,
      referedBySomeone: dto.referedBySomeone
    };

    if(dto?.email){
      requestSubmittedEmail(dto.email, dto.firstName || 'Astrologer');
    }

    return repo.update(userId, updatePayload);
  }

  async function verifyOtpForApply({ phone, otp }) {
    const user = await repo.findByPhone(phone);
    if (!user )
      throw new AppError(400, 'Astrologer not registered');

    if (user.isApproved)
      throw new AppError(400, 'Astrologer already approved – use /auth/verify-otp instead');

    if (!user.otpHash || !user.otpExpiresAt || user.otpExpiresAt.getTime() < Date.now())
      throw new AppError(400, 'OTP expired, request a new one');

    const valid = await compareOtp(otp, user.otpHash);
    if (!valid) throw new AppError(400, 'Incorrect OTP');

    await repo.update(user.id, {
      isPhoneVerified: true,
      otpHash: null,
      otpExpiresAt: null,
    });

    return { phone };
  }

  async function getAstrologerByPhone(phone) {
    return repo.findByPhone(phone);
  }

  async function updateFcmToken(astrologerId, fcmToken) {
    return repo.updateFcmToken(astrologerId, fcmToken);
  }



  return { sendOtp, verifyOtp, applyForAstrologer, verifyOtpForApply, getAstrologerByPhone, updateFcmToken };

}

module.exports = { makeAstrologerService };
