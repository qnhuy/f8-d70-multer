const uploadCloud = require('../middlewares/uploadCloud')
const validate = require('../middlewares/validate')
const {
	createProductSchema,
	updateProductSchema,
} = require('../validations/product.schema')
const cloudinary = require('../configs/cloudinary')

const router = require('express').Router()

router.post(
	'/',
	uploadCloud.single('image'),
	validate(createProductSchema),
	(req, res) => {
		console.log(req.file)
		const imgUrl = req.file?.path
		if (!imgUrl) {
			return res
				.status(400)
				.json({ message: 'Please upload product image' })
		}

		res.status(200).json({
			message: 'Product created successfully',
			data: req.body,
		})
	},
)

router.post('/gallery', uploadCloud.array('images', 5), (req, res) => {
	const images = req?.files
	if (!images || images.length === 0) {
		return res
			.status(400)
			.json({ message: 'Please upload at least 1 image' })
	}

	const imageUrls = images.reduce((totalUrls, image) => {
		totalUrls.push(image.path)
		return totalUrls
	}, [])

	res.status(200).json({
		message: `${images.length} image${images.length > 0 ? 's' : ''} uploaded successfully`,
		urls: imageUrls,
	})
})

router.patch(
	'/:id',
	uploadCloud.single('image'),
	validate(updateProductSchema),
	(req, res) => {
		const productPatchData = req.body
		if (productPatchData.keys.length === 0) {
			return res.status(404).json({ message: 'Product not found' })
		}
		res.status(200).json({
			message: 'Product updated successfully',
			data: { ...productPatchData, imageUrl: req.file?.path },
		})
	},
)

router.delete('/image', async (req, res) => {
	try {
		const { publicId } = req.query
		if (!publicId) {
			const error = new Error('publicId is required')
			error.code = 400
			throw error
		}

		const response = await cloudinary.uploader.destroy(publicId)
		if (response.result !== 'ok') {
			const error = new Error('Image not found/Invalid publicId')
			error.code = 404
			throw error
		}

		res.status(200).json({ message: 'Image deleted successfully' })
	} catch (err) {
		return res.status(err.code).json({
			message: err.message || 'Image not found/Invalid publicId',
		})
	}
})

module.exports = router
