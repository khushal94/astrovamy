function makeAstrologerService(prisma) {

    async function getAstrologerList(filters) {
        const {
            category,
            languages,
            experienceYrs,
            primarySkills,
            country,
            gender,
            sortBy
        } = filters;

        const whereClause = {
            //----uncomment in production
            //isVerified: true
        };


        if (experienceYrs) whereClause.experienceYrs = { gte: parseInt(experienceYrs) };

        if (country && typeof country === 'string' && country.trim() !== '') {
            whereClause.country = country.trim();
        }
        if (gender && typeof gender === 'string' && gender.trim() !== '') {
            whereClause.gender = gender.trim();
        }

        if (primarySkills && typeof primarySkills === 'string' && primarySkills.trim() !== '') {
            whereClause.primarySkills = { array_contains: primarySkills.split(',').map(s => s.trim()) };
        }

        if (languages && typeof languages === 'string' && languages.trim() !== '') {
            whereClause.languages = { array_contains: languages.split(',').map(s => s.trim()) };
        }

        if (category && typeof category === 'string' && category.trim() !== '') {
            whereClause.astrologerCategory = { array_contains: category.split(',').map(s => s.trim()) };
        }

        // Sorting logic
        let orderBy = undefined;
        switch (sortBy) {
            case 'popularity':
            case 'totalOrdersHighToLow':
                orderBy = { totalBookings: 'desc' };
                break;
            case 'totalOrdersLowToHigh':
                orderBy = { totalBookings: 'asc' };
                break;
            case 'experienceHighToLow':
                orderBy = { experienceYrs: 'desc' };
                break;
            case 'experienceLowToHigh':
                orderBy = { experienceYrs: 'asc' };
                break;
            case 'priceLowToHigh':
                orderBy = { chatRate: 'asc' };
                break;
            case 'priceHighToLow':
                orderBy = { chatRate: 'desc' };
                break;
            default:
                orderBy = undefined; // No sorting
        }

        return prisma.astrologer.findMany({
            where: whereClause,
            orderBy,
            select: {
                id: true,
                firstName: true,
                lastName: true,
                astrologerCategory: true,
                voiceCallRate: true,
                videoCallRate: true,
                chatRate: true, // Make sure chatRate is included
                languages: true,
                experienceYrs: true,
                primarySkills: true,
                allSkills: true,
                country: true,
                gender: true,
                totalBookings: true // Make sure totalBookings is included
            }
        });
    }




    async function getAstrologerByIdService(prisma, id) {
        const astrologerId = Number(id);

        // Step 1: Get astrologer
        console.log(`prisma.astrologer: ${prisma.astrologer}`);
        const astrologer = await prisma.astrologer.findUnique({
            where: { id: astrologerId }
        });

        if (!astrologer) {
            return null;
        }

        // Step 2: Get reviews for this astrologer
        const reviews = await prisma.review.findMany({
            where: { astrologerId: astrologerId },
            orderBy: { createdAt: 'desc' },
            include: {
                by: {
                    select: { id: true, firstName: true, lastName: true, avatarUrl: true } // include reviewer details
                }
            }
        });




        return {
            ...astrologer,
            reviews,

        };
    }


    async function getAllSkills() {
        return await prisma.skillSetting.findMany({  where: { isActive: true, isDeleted:false } });
    }

    async function getAllCategories() {
        return await prisma.category.findMany({ where: { isActive: true, isDeleted:false } });
    }


    return {
        getAstrologerByIdService,
        getAllSkills,
        getAstrologerList,
        getAllCategories

    };

}


module.exports = {
    makeAstrologerService,
};
