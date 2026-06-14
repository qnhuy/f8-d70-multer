const cloudinary = require('../configs/cloudinary')

async function cleanupUploadedFiles(req) {
	const files = []

	if (req.file) {
		files.push(req.file)
	}

	if (Array.isArray(req.files)) {
		files.push(...req.files)
	}

	if (files.length === 0) {
		return
	}

	await Promise.allSettled(
		files
			.map((file) => file.filename || file.public_id)
			.filter(Boolean)
			.map((publicId) => cloudinary.uploader.destroy(publicId)),
	)
}

module.exports = function validate(scheme, source = 'body') {
	return async function (req, res, next) {
		const result = scheme.safeParse(req[source])

		if (!result.success) {
			await cleanupUploadedFiles(req)

			const errMessages =
				result.error.issues[0].code === 'invalid_type'
					? result.error.issues[0].message
					: result.error.flatten().fieldErrors
			return res.status(422).json({ errors: errMessages })
		}

		req[source] = result.data
		next()
	}
}
