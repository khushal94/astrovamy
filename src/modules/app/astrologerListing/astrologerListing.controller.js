const { makeAstrologerService, getAstrologerByIdService } = require('./astrologerListing.service');
const { success } = require('../../../shared/responses');
const {languages, gender} = require('../../../config/data');

async function getAstrologerListController(req, reply) {
  const { sortBy, category, languagesSpoken, experienceYrs, primarySkills, country, gender } = req.query;

  const svc = makeAstrologerService(req.server.prisma);
  const data = await svc.getAstrologerList({
    category,
    languagesSpoken,
    experienceYrs,
    primarySkills,
    country,
    gender,
    sortBy
  });

  reply.send(success(data, 'Astrologer list fetched successfully'));
}


async function getAstrologerByIdController(req, reply) {
  const { id } = req.params;

  // Validate ID is a number
  if (isNaN(id)) {
    return reply.status(400).send({
      success: false,
      message: 'Invalid ID format'
    });
  }
  console.log(`Fetching astrologer with ID: ${id}`);
  const svc = makeAstrologerService(req.server.prisma);
  const astrologer = await svc.getAstrologerByIdService(req.server.prisma, id);

  if (!astrologer) {
    return reply.status(404).send({
      success: false,
      message: 'Astrologer not found'
    });
  }

  return reply.send({
    success: true,
    data: astrologer
  });
}



async function filterList(req, reply) {
  const svc = makeAstrologerService(req.server.prisma);
  const [skills, categories] = await Promise.all([
    svc.getAllSkills(),
    svc.getAllCategories()
  ]);

  const gendersList = gender;

  const languagesList = languages;

  return reply.send({
    success: true,
    data: {
      skills,
      categories,
      gendersList,
      languagesList
    }
  });
}





module.exports = {
  getAstrologerListController,
  getAstrologerByIdController,
  filterList
};
