const multer = require('multer')

module.exports = function handleMulterError(err, req, res, next) {
	if (err instanceof multer.MulterError) {
		switch (err.code) {
			case 'LIMIT_FILE_SIZE':
				return res.status(400).json({
					message: 'File size is too big. Maximum file size is 3MB',
				})
			case 'LIMIT_FILE_COUNT':
				return res.status(400).json({
					message: 'Too many files. Please upload at most 5 files',
				})
			case 'LIMIT_UNEXPECTED_FILE':
				return res
					.status(400)
					.json({ message: `Field "${err.field}" is not allowed` })
			default:
				return res
					.status(400)
					.json({ message: 'Upload erorr: ' + err.message })
		}
	}

	if (
		err.message &&
		err.message.includes('Only accept jpeg, jpg, png, webp')
	) {
		return res.status(400).json({ message: err.message })
	}

	res.status(500).json({ message: 'Server error. Please try again later' })
}
