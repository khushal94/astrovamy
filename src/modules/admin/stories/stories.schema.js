const createStorySchema = {
    body: {
        type: 'object',
        required: ['astrologerId', 'title', 'mediaUrl', 'mediaType'],
        properties: {
            astrologerId: { type: 'integer' },
            title: { type: 'string', maxLength: 150 },
            mediaUrl: { type: 'string', maxLength: 255 },
            mediaType: { type: 'string', enum: ['image', 'video'] }, // example enum
            viewsCount: { type: 'integer', default: 0 },
            isActive: { type: 'boolean', default: true },
            expiresAt: { type: 'string', format: 'date-time' }
        }
    }
};


module.exports = {
    createStorySchema,
};