module.exports = function notFoundHandler(req, res) {
	res.status(404).json({ message: `Cannot ${req.method} ${req.path}` })
}
