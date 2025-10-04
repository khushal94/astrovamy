const { makeLocationService } = require('./fileUpload.service');
const { extractPayloadLocation } = require('../../../config/helper'); 

async function uploadFile(req, reply) {
    const location = req?.params?.location;
    
    try {
        const payload = await extractPayloadLocation(req, location);

        return reply.send({
            success: true,
            message: 'file uploaded successfully',
            data: payload
        });
    } catch (error) {
        console.error('Upload error:', error);
        return reply.status(500).send({
            success: false,
            message: error.message || 'Something went wrong'
        });
    }
}

module.exports = { uploadFile };
