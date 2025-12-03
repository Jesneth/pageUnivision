const menuHamburguesa = document.getElementById('menuHamburguesa');
const listaMenu = document.getElementById('listaMenu');

// Abrir y cerrar menú
menuHamburguesa.addEventListener('click', () => {
    menuHamburguesa.classList.toggle('active');
    listaMenu.classList.toggle('active');
});

// Cerrar menú al hacer clic en un enlace
const links = document.querySelectorAll('.link');
links.forEach(link => {
    link.addEventListener('click', () => {
        menuHamburguesa.classList.remove('active');
        listaMenu.classList.remove('active');
    });
});

// Scroll suave
document.querySelectorAll('a[href^="#"]').forEach(function(enlace) {
    enlace.addEventListener('click', function(e) {
        e.preventDefault();
        const destino = document.querySelector(this.getAttribute('href'));
        if (destino) {
            const altura = menu.offsetHeight;
            const posicion = destino.offsetTop - altura;
            
            window.scrollTo({
                top: posicion,
                behavior: 'smooth'
            });
        }
    });
});

// Formulario de cotizacion
const formCotizacion = document.getElementById('formCotizacion');

formCotizacion.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const datos = new FormData(formCotizacion);
    const informacion = {};
    
    for (let [key, value] of datos.entries()) {
        informacion[key] = value;
    }
    
    console.log('Datos de cotizacion:', informacion);
    
    mostrarMensaje('¡Solicitud enviada con éxito! Nos pondremos en contacto contigo pronto.');
    formCotizacion.reset();
});

// Formulario de contacto
const formContacto = document.getElementById('formContacto');

formContacto.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const datos = new FormData(formContacto);
    const informacion = {};
    
    for (let [key, value] of datos.entries()) {
        informacion[key] = value;
    }
    
    console.log('Datos de contacto:', informacion);
    
    mostrarMensaje('¡Mensaje enviado con éxito! Te responderemos a la brevedad.');
    formContacto.reset();
});

// Funcion para mostrar mensajes
function mostrarMensaje(texto) {
    const mensaje = document.createElement('div');
    mensaje.textContent = texto;
    mensaje.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #10b981;
        color: white;
        padding: 20px 30px;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        z-index: 10000;
        font-weight: 500;
    `;
    
    document.body.appendChild(mensaje);
    
    setTimeout(function() {
        mensaje.remove();
    }, 4000);
}

// Click en las fotos de la galeria
const fotosGaleria = document.querySelectorAll('.foto-galeria');

fotosGaleria.forEach(function(foto) {
    foto.addEventListener('click', function() {
        const imagen = foto.querySelector('img').src;
        abrirImagen(imagen);
    });
});

// Funcion para abrir imagen grande
function abrirImagen(src) {
    const ventana = document.createElement('div');
    ventana.innerHTML = `
        <div style="position: relative; max-width: 90%; max-height: 90%;">
            <span style="position: absolute; top: -40px; right: 0; font-size: 40px; color: white; cursor: pointer;">&times;</span>
            <img src="${src}" style="max-width: 100%; max-height: 90vh; border-radius: 10px;">
        </div>
    `;
    
    ventana.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.95);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    const botonCerrar = ventana.querySelector('span');
    botonCerrar.addEventListener('click', function() {
        ventana.remove();
    });
    
    ventana.addEventListener('click', function(e) {
        if (e.target === ventana) {
            ventana.remove();
        }
    });
    
    document.body.appendChild(ventana);
}

// Cambiar link activo al hacer scroll
window.addEventListener('scroll', function() {
    const secciones = document.querySelectorAll('section[id]');
    const posicionScroll = window.pageYOffset;

    secciones.forEach(function(seccion) {
        const top = seccion.offsetTop - 100;
        const altura = seccion.offsetHeight;
        const id = seccion.getAttribute('id');
        
        if (posicionScroll >= top && posicionScroll < top + altura) {
            enlaces.forEach(function(enlace) {
                enlace.style.color = '#333';
                if (enlace.getAttribute('href') === `#${id}`) {
                    enlace.style.color = '#6366f1';
                }
            });
        }
    });
});

console.log('Pagina cargada correctamente!');
