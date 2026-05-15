const express = require('express')
const route = express.Router()

const { getIndex, getEmpty, getServicios, getProductos, getRegistro, getLogin } = require('../controllers/publicControllers');

route.get('/', getEmpty)

route.get('/index', getIndex)

route.get('/servicios', getServicios)

route.get('/productos', getProductos)

route.get('/registro', getRegistro)

route.get('/login', getLogin)

module.exports = route