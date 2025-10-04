// prisma/seed.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  await prisma.user.createMany({
    data: [
      {
        firstName: 'Raj',
        lastName: 'Sharma',
        email: 'raj.sharma@example.com',
        country: 'India',
        state: 'Rajasthan',
        city: 'Jaipur',
        pincode: '302001',
        gender: 'male',
        dateOfBirth: new Date('1990-05-12'),
        dailyContributionHrs: 4,
        primarySkills: 'Vedic Astrology',
        languages: 'Hindi, English',
        experienceYrs: 8,
        worksElsewhere: false,
        interviewTime: '10:00 AM',
        currentAddress: '123, Main Street',
        longBio: 'Experienced astrologer with deep knowledge of Vedic astrology.',
        phoneNumber: '9876543210',
        isLive: true,
        isChatAvailable: true,
        isCallAvailable: true
      },
      {
        firstName: 'Priya',
        lastName: 'Mehta',
        email: 'priya.mehta@example.com',
        country: 'India',
        state: 'Maharashtra',
        city: 'Mumbai',
        pincode: '400001',
        gender: 'female',
        dateOfBirth: new Date('1988-07-22'),
        dailyContributionHrs: 3,
        primarySkills: 'Numerology',
        languages: 'Hindi, Marathi',
        experienceYrs: 6,
        worksElsewhere: true,
        interviewTime: '3:00 PM',
        currentAddress: '456, Marine Drive',
        longBio: 'Specialist in numerology and relationship guidance.',
        phoneNumber: '9123456780',
        isLive: false,
        isChatAvailable: false,
        isCallAvailable: false
      }
    ]
  });

  console.log('✅ Seed data inserted successfully!');
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
