const getEmpty = (req, res) => {
    res.render('index', {
        titulo: "Titulo de la pantalla de inicio"
    })
}

const getIndex = (req, res) => {
    res.render('index', {
        titulo: "Titulo de la pantalla de inicio"
    })
}

const getServicios = (req, res) => {
    res.render('servicios', {
        titulo: "Titulo de la pantalla de servicios",
        servicios: [
            {
                id: 1,
                nombre: 'Servicio 1',
                descripcion: "Esta es la descripción del servicio 1"
            },
            {
                id: 2,
                nombre: 'Servicio 2',
                descripcion: "Esta es la descripción del servicio 2"
            },
            {
                id: 3,
                nombre: 'Servicio 3',
                descripcion: "Esta es la descripción del servicio 3"
            },
            {
                id: 4,
                nombre: 'Servicio 4',
                descripcion: "Esta es la descripción del servicio 4"
            },
            {
                id: 1,
                nombre: 'Servicio 1',
                descripcion: "Esta es la descripción del servicio 1"
            }
        ]
    })
}

const getProductos = async (req, res) => {
    try {
        const response = await fetch('https://api.warframestat.us/warframes')
        const warframes = await response.json()

        res.render('productos', {
            titulo: "",
            warframes
        })
    }
    catch {
        console.log("Error al consultar la api de warframe")
    }

}

const getRegistro = (req, res) => {
    res.render('registro', {
        titulo: "Titulo de la pantalla de registro"
    })
}

const getLogin = (req, res) => {
    res.render('login', {
        titulo: "Titulo de la pantalla de login"
    })
}

module.exports = { getEmpty, getIndex, getServicios, getProductos, getRegistro, getLogin }