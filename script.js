// Elementos principales
const regalo = document.getElementById('regalo');
const btnAbrir = document.getElementById('btnAbrir');
const portada = document.getElementById('portada');
const felicitacion = document.getElementById('felicitacion');

const audio = document.getElementById('audioNavidad');
const btnMusica = document.getElementById('btnMusica');

const inputPara = document.getElementById('inputPara');
const inputDe = document.getElementById('inputDe');
const inputMensaje = document.getElementById('inputMensaje');

let abierto = false;

// Abrir el regalo y cambiar de pantalla
function abrirRegalo() {

    if (abierto) {
        return;
    }

    abierto = true;

    regalo.classList.add('abierto');

    audio.play()
        .then(() => {
            btnMusica.textContent = '🎵 Música: ON';
            btnMusica.classList.add('activo');
        })
        .catch(() => {});

    // Esperar mientras sale el logo
    setTimeout(() => {
        portada.classList.add('saliendo');
    }, 1700);

    // Mostrar la felicitacion
    setTimeout(() => {
        portada.classList.add('oculto');
        felicitacion.classList.remove('oculto');
    }, 2300);
}

btnAbrir.addEventListener('click', abrirRegalo);
regalo.addEventListener('click', abrirRegalo);

// Abrir el regalo tambien con el teclado
regalo.addEventListener('keydown', (evento) => {
    if (evento.key === 'Enter' || evento.key === ' ') {
        evento.preventDefault();
        abrirRegalo();
    }
});

// Control de musica
btnMusica.addEventListener('click', () => {

    if (audio.paused) {
        audio.play()
            .then(() => {
                btnMusica.textContent = '🎵 Música: ON';
                btnMusica.classList.add('activo');
            })
            .catch(() => {});
    } else {
        audio.pause();
        btnMusica.textContent = '🎵 Música: OFF';
        btnMusica.classList.remove('activo');
    }

});

// Personalizacion y enlaces para compartir
function actualizarTarjeta() {

    const para = inputPara.value.trim();
    const de = inputDe.value.trim();
    const mensaje = inputMensaje.value;

    document.getElementById('textoPara').textContent = para ? `Para ${para}:` : '';

    document.getElementById('textoDe').textContent = de ? `De parte de ${de}` : '';

    document.getElementById('textoMensaje').textContent = mensaje;

    document.getElementById('saludoPortada').textContent = para
        ? `${para}, tienes una felicitación`
        : 'Tienes una felicitación';

    actualizarEnlacesCompartir();
}

// Crear enlace con los datos de la tarjeta
function generarEnlace() {

    const url = new URL(window.location.href.split('?')[0]);

    if (inputPara.value.trim()) {
        url.searchParams.set('para', inputPara.value.trim());
    }

    if (inputDe.value.trim()) {
        url.searchParams.set('de', inputDe.value.trim());
    }

    if (inputMensaje.value.trim()) {
        url.searchParams.set('mensaje', inputMensaje.value.trim());
    }

    return url.href;
}

// Actualizar enlaces para compartir
function actualizarEnlacesCompartir() {

    const enlace = encodeURIComponent(generarEnlace());

    const texto = encodeURIComponent('🎄 Felicitación navideña del IES Enrique Tierno Galván:');

    document.getElementById('btnWhatsapp').href =
        `https://wa.me/?text=${texto}%20${enlace}`;

    document.getElementById('btnCorreo').href =
        `mailto:?subject=${encodeURIComponent('¡Feliz Navidad! - IES Enrique Tierno Galván')}&body=${texto}%0A${enlace}`;

    document.getElementById('btnX').href =
        `https://twitter.com/intent/tweet?text=${texto}&url=${enlace}`;

}

// Leer datos de la URL si vienen compartidos
const params = new URLSearchParams(window.location.search);

if (params.has('para')) {
    inputPara.value = params.get('para');
}

if (params.has('de')) {
    inputDe.value = params.get('de');
}

if (params.has('mensaje')) {
    inputMensaje.value = params.get('mensaje');
}

// Actualizar la tarjeta al escribir
inputPara.addEventListener('input', actualizarTarjeta);
inputDe.addEventListener('input', actualizarTarjeta);
inputMensaje.addEventListener('input', actualizarTarjeta);

// Boton copiar enlace
document.getElementById('btnCopiar').addEventListener('click', () => {

    navigator.clipboard.writeText(generarEnlace())
        .then(() => {
            document.getElementById('avisoCopiar').textContent =
                '¡Enlace copiado al portapapeles!';
        })
        .catch(() => {
            document.getElementById('avisoCopiar').textContent =
                'No se ha podido copiar el enlace.';
        });

});

// Inicializar tarjeta al cargar
actualizarTarjeta();