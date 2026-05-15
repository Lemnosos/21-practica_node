const express = require('express');

require('dotenv').config()

const app = express();
const port = process.env.PORT || 3000;

//indicamos a express cual es la carpeta publica
app.use(express.static(__dirname + '/public'))

//indicamos a view engine q va a usar archivos tipo EJS
app.set('view engine', 'ejs')

//asignamos a las vistas, la ruta donde van a estar almacenadas las vistas
app.set("views", __dirname + "/views");

app.use("/", require("./routes/publicRoutes"));

app.listen(port, () => {
    console.log('servidor por el puerto', port)
})