const createFeedbackSchema = {
    body: {
        type: 'object',
        required: ['content', 'by'],
        properties: {
            content: { type: 'string', minLength: 1 },
            by: { type: 'string', enum: ['user', 'astrologer'] },
            astrologerId: { type: 'integer', nullable: true },
            userId: { type: 'integer', nullable: true }
        },
        additionalProperties: false
    }
};

module.exports = {
    createFeedbackSchema
};
