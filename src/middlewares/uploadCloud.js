const multer = require('multer')
const { CloudinaryStorage } = require('multer-storage-cloudinary')
const cloudinaryConfig = require('../configs/cloudinary')

const storage = new CloudinaryStorage({
	cloudinary: cloudinaryConfig,
	params: {
		folder: 'f8-multer',
		allowed_formats: ['jpg', 'jpeg', 'png', 'webp'],
	},
})

const uploadCloud = multer({
	storage,
	limits: {
		fileSize: 3 * 1024 * 1024, //5mb
	},
})

module.exports = uploadCloud
