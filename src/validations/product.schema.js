const { coerce, object, string, number } = require('zod')

const createProductSchema = object({
	name: string('Product name is required')
		.min(2, 'Product name must be at least 2 characters')
		.max(100, 'Product name must be at most 100 characters'),
	price: coerce
		.number('Price is required')
		.gt(0, 'Price must be greater than 0'),
	stock: coerce
		.number()
		.gte(0, 'Price must be greater than or equal 0')
		.default(0)
		.optional(),
	description: string()
		.max(500, 'Description must be at most 500 characters')
		.optional(),
})

const updateProductSchema = createProductSchema.partial()

module.exports = { createProductSchema, updateProductSchema }
