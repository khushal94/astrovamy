const { inNews } = require('../../../config/data');
const customerStories = require('../../../config/customerStory');

function makeDashboardService(prisma) {
  return {
    async getDashboardStats() {


      // Fetch 10 astrologers who are live
      const liveAstrologers = await prisma.astrologer.findMany({
        where: {

          // isLive: true
        },
        take: 10,
        select: {
          id: true,
          firstName: true,
          lastName: true,
          isLive: true,
          avatarUrl: true
        }
      });

      const astrologerKeys = {
        id: true,
        firstName: true,
        lastName: true,
        isChatAvailable: true,
        isCallAvailable: true,
        experienceYrs: true,
        languages: true,
        voiceCallRate: true,
        videoCallRate: true,
        avatarUrl: true,
        isCertified:true
      }

      // Fetch 10 astrologers available for chat
      const chatAstrologers = await prisma.astrologer.findMany({
        where: {
          // isChatAvailable: true
        },
        take: 10,
        orderBy: {
          createdAt: 'desc' // optional, to get recent astrologers first
        },
        select: astrologerKeys
      });

      // Fetch 10 astrologers available for call
      const callAstrologers = await prisma.astrologer.findMany({
        where: {
          // isCallAvailable: true
        },
        take: 10,
        orderBy: {
          createdAt: 'desc'
        },
        select: astrologerKeys
      });

      // Fetch 5 banners
      const banners = await prisma.banner.findMany({
        take: 5,

        select: {
          id: true,
          url: true,
          location: true
        }
      });


      const poojas = await prisma.poojaCatalog.findMany({
        take: 5,
        select: {
          id: true,
          title: true,
          description: true,
          basePrice: true,
          imageUrl: true
        }
      });

      const blogs = await prisma.blog.findMany({
        take: 5,
        where: {
          isDraft: false
        },
        orderBy: {
          createdAt: 'desc'
        },
        select: {
          id: true,
          title: true,
          summary: true,
          previewImage: true
        }
      });

      const celebrities = await prisma.celebrity.findMany({
        take: 5,
        orderBy: {
          createdAt: 'desc'
        },
        select: {
          id: true,
          name: true,
          photoUrl: true,
          message: true,
          badgeUrl: true
        }
      });


      const categories = await prisma.category.findMany({
        select: {
          id: true,
          name: true,
          icon: true,
        },
        where: { isDeleted: false, isActive: true }
      });

      return {
        banners,
        liveAstrologers,
        chatAstrologers,
        callAstrologers,
        categories,
        poojas,
        customerStories,
        blogs,
        celebrities,
        inNews
      };
    }
  };
}

function makeTestService() {
  return {
    checkApiStatus: () => {
      return { message: 'api working' };
    }
  };
}

module.exports = { makeDashboardService, makeTestService };
