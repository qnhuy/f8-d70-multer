const multer = require('multer')
const path = require('path')

const storage = multer.diskStorage({
	destination: 'public/uploads',
	filename: (req, file, callback) => {
		const ext = path.extname(file.originalname)
		const uniqueName =
			Date.now() + '-' + Math.round(Math.random() * 1e9) + ext
		callback(null, uniqueName)
	},
})

const FILE_ACCEPTION = {
	ACCEPT: true,
	DECLINE: false,
}

const upload = multer({
	storage,
	fileFilter(req, file, callback) {
		const allowedTypes = [
			'image/jpeg',
			'image/jpg',
			'image/png',
			'image/webp',
		]
		if (allowedTypes.includes(file.mimetype)) {
			callback(null, FILE_ACCEPTION.ACCEPT)
			return
		}
		callback(
			new Error('Only accept jpeg, jpg, png, webp'),
			FILE_ACCEPTION.DECLINE,
		)
	},
	limits: {
		fileSize: 3 * 1024 * 1024, //5mb
	},
})

module.exports = upload
