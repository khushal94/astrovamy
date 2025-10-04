// src/modules/astrologer/astrologer.schema.js

const {
  requestOtpSchema: userRequestOtpSchema,
  verifyOtpSchema:  userVerifyOtpSchema
} = require('../../app/user/user.schema');


const applyAstrologerSchema = {
  body: {
    type: 'object',
    required: [
      'phone','firstName','lastName','email','country','state','city','pincode',
      'gender','dateOfBirth','dailyContributionHrs','primarySkills','languages',
      'experienceYrs','worksElsewhere','interviewTime','address','longBio'
    ],
    additionalProperties: false,
    properties: {
      phone:               { type:'string', pattern:'^\\+?[1-9]\\d{9,14}$' },
      firstName:           { type:'string', minLength:1 },
      lastName:            { type:'string', minLength:1 },
      email:               { type:'string', format:'email' },
      country:             { type:'string' },
      state:               { type:'string' },
      city:                { type:'string' },
      pincode:             { type:'string' },
      gender:              { type:'string', enum:['male','female','other'] },
      dateOfBirth:         { type:'string', format:'date' },
      dailyContributionHrs:{ type:'number', minimum:1, maximum:24 },
      primarySkills:       { type:'array', items:{ type:'string' } },
      languages:           { type:'array', items:{ type:'string' } },
      experienceYrs:       { type:'integer', minimum:0 },
      worksElsewhere:      { type:'boolean' },
      interviewTime:       { type:'string' },
      address:             { type:'string', minLength:10 },
      longBio:             { type:'string' },
      referCode:           { type:'string' }          // optional
    }
  }
};

module.exports = {
  requestOtpSchema: userRequestOtpSchema,
  verifyOtpSchema : userVerifyOtpSchema,
  applyAstrologerSchema                       
};

