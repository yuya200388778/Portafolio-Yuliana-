const express = require('express')
const path = require('node:path')
const mountApi = require('./api.cjs')

const app = express()
const build = path.resolve(__dirname, '../build')
mountApi(app)
app.use(express.static(build))
app.get('/', (_req, res) => res.sendFile(path.join(build, 'index.html')))
const port = process.env.PORT || 3000
app.listen(port, () => console.log('Portafolio disponible en el puerto', port))
