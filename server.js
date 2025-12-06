const express = require('express')
const cors = require('cors')
const app = express()
const port = 3000

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
	res.send('Hello World!')
})

app.post('/', (req, res) => {
	res.send('post request')
})