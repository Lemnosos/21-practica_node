const formReg = document.querySelector('#formularioRegistro')
const formSign = document.querySelector('#formularioSign')

formReg?.addEventListener("submit", (ev) => {
    ev.preventDefault()
    const nombre = formReg.nombre.value;
    const apellido = formReg.apellido.value;
    const email = formReg.email.value;

    alert(`Bienvenido al equipo ${nombre} ${apellido}.
        En breves te mandaremos un correo a la doreccion: ${email} `)
})

formSign?.addEventListener("submit", (ev) => {
    ev.preventDefault()
    const usuario = formSign.usuario.value;
    const contraseña = formSign.contraseña.value;

    if (contraseña == 'adelante')
        alert(`Bienvenido de nuevo ${usuario}.`)
    else
        alert(`Contraseña incorrecta.`)
})