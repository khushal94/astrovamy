
const createCategorySchema = {
    body: {
        type: 'object',
        required: ['name'], // ✅ name is mandatory
        properties: {
            name: { type: 'string' },
            icon: { type: 'string' },
            isActive: { type: 'boolean' }
        }
    }
}


module.exports = { createCategorySchema }
