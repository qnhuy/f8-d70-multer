require('dotenv').config()

const express = require('express')
const app = express()
const port = 3000
const cors = require('cors')

const appRouter = require('./src/routes/product.route')
const handleMulterError = require('./src/middlewares/handleMulterError')
const notFoundHandler = require('./src/middlewares/notFoundHandler')

app.use(express.static('public'))
app.use(cors())
app.use(express.json())

app.use('/products', appRouter)

app.use(notFoundHandler)
app.use(handleMulterError)

app.listen(port, () => {
	console.log(`Example app listening on port ${port}`)
})
