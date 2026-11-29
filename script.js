/* Cambia estos dos datos si quieres personalizarlo. */
const CONFIG = {
  anio: 2026,
  nombre: '', // si pones un nombre, aparece en el título
  zona: 'Europe/Madrid' // las casillas abren a medianoche en esta zona
};

/* Foto, audio o enlace por día. Todo es opcional: lo que no pongas no sale.
   3:  { foto: 'fotos/03.jpg', fotoAlt: 'La playa aquel día' }
   7:  { audio: 'canciones/07.mp3', cancion: { titulo: 'Nuestra canción' } }
   12: { cancion: { titulo: 'La de aquel verano', enlace: 'https://open.spotify.com/track/...', sitio: 'Spotify' } }
*/
const MEDIA = {
  1: { foto: 'fotos/optimizadas/01.jpg', cancion: { titulo: 'As You Are · The Weeknd', enlace: 'https://open.spotify.com/intl-es/track/4Da8d2dbh0p9cEqMgwvhUE?si=3ac6a9cc2e9740e4', sitio: 'Spotify' } },
  2: { foto: 'fotos/optimizadas/02.jpg', cancion: { titulo: 'CUANDO NADIE NOS MIRA · Natos y Waor, Recycled J', enlace: 'https://open.spotify.com/intl-es/track/6o1MoNm7rIBsS0LptH7Wjq?si=ee59fa59433d4b28', sitio: 'Spotify' } },
  3: { foto: 'fotos/optimizadas/03.jpg', cancion: { titulo: 'SKR SKR · Recycled J, mvrk', enlace: 'https://open.spotify.com/intl-es/track/5jZprk4ZbVJBlZNCyvRYWa?si=da028c838ad34e35', sitio: 'Spotify' } },
  4: { foto: 'fotos/optimizadas/04.jpg', cancion: { titulo: 'BbY WOW · KAROL G, Judeline', enlace: 'https://open.spotify.com/intl-es/track/3h5T5JypYU7huFiVYhv1dr?si=7252b26f571e4fd0', sitio: 'Spotify' } },
  5: { foto: 'fotos/optimizadas/05.jpg', cancion: { titulo: 'Extrañándote · Zhamira, Jay Wheeler', enlace: 'https://open.spotify.com/intl-es/track/6pTKWN96v1dpEaBMzDYlww?si=b8c28af11d0941e2', sitio: 'Spotify' } },
  6: { foto: 'fotos/optimizadas/06.jpg', cancion: { titulo: 'CONEXIÓN PSÍQUICA · Aitana', enlace: 'https://open.spotify.com/intl-es/track/6rWIHEedAYET828v7QY22S?si=46a7ccde414940a5', sitio: 'Spotify' } },
  7: { foto: 'fotos/optimizadas/07.jpg', cancion: { titulo: 'Nothing Without You · The Weeknd', enlace: 'https://open.spotify.com/intl-es/track/3Te3gG6MPEDNqLGzWrjKC3?si=97f89e5f5a6f4d1c', sitio: 'Spotify' } },
  8: { foto: 'fotos/optimizadas/08.jpg', cancion: { titulo: 'Red Terror · The Weeknd', enlace: 'https://open.spotify.com/intl-es/track/6rUkR30u6U1TZywQqeR5UT?si=0a95e0b6f3a14848', sitio: 'Spotify' } },
  9: { foto: 'fotos/optimizadas/09.jpg', cancion: { titulo: 'In Your Eyes · The Weeknd', enlace: 'https://open.spotify.com/intl-es/track/7szuecWAPwGoV1e5vGu8tl?si=84b67d6ed9fc40a3', sitio: 'Spotify' } },
  10: { foto: 'fotos/optimizadas/10.jpg', cancion: { titulo: 'Niagara Falls · The Weeknd', enlace: 'https://open.spotify.com/intl-es/track/2v0AG62ZHtD3I4YmTb3WYM?si=7ea6b07de80c42b3', sitio: 'Spotify' } },
  11: { foto: 'fotos/optimizadas/11.jpg', cancion: { titulo: 'The Abyss (feat. Lana Del Rey) · The Weeknd, Lana Del Rey', enlace: 'https://open.spotify.com/intl-es/track/5ZDKPFRZC6QlJpf8bCIXTs?si=e28c61ed6afa48b9', sitio: 'Spotify' } },
  12: { foto: 'fotos/optimizadas/12.jpg', cancion: { titulo: 'Earned It · The Weeknd', enlace: 'https://open.spotify.com/track/2PIvq1pGrUjY007X5y1UpM', sitio: 'Spotify' } },
  13: { foto: 'fotos/optimizadas/13.jpg', cancion: { titulo: 'Less Than Zero · The Weeknd', enlace: 'https://open.spotify.com/intl-es/track/2D4dV2KXDTszzJ3p3cFqhA?si=fc7ea24efc034c83', sitio: 'Spotify' } },
  14: { foto: 'fotos/optimizadas/14.jpg', cancion: { titulo: 'Out of Time · The Weeknd', enlace: 'https://open.spotify.com/intl-es/track/2SLwbpExuoBDZBpjfefCtV?si=bf20751b38d446c5', sitio: 'Spotify' } },
  15: { foto: 'fotos/optimizadas/15.jpg', cancion: { titulo: 'The Morning · The Weeknd', enlace: 'https://open.spotify.com/intl-es/track/4jBfUB4kQJCWOrjGLQqhO0?si=675081a78ebb4fb3', sitio: 'Spotify' } },
  16: { foto: 'fotos/optimizadas/16.jpg', cancion: { titulo: 'Wicked Games · The Weeknd', enlace: 'https://open.spotify.com/intl-es/track/00aqkszH1FdUiJJWvX6iEl?si=e0eaaa60b64d4258', sitio: 'Spotify' } },
  17: { foto: 'fotos/optimizadas/17.jpg', cancion: { titulo: '16 · KYR4, Vnder', enlace: 'https://open.spotify.com/intl-es/track/6JONsoOlt1pQFshri5qcOt?si=9b583811da8e4646', sitio: 'Spotify' } },
  18: { foto: 'fotos/optimizadas/18.jpg', cancion: { titulo: 'Tu Silueta · Diegote', enlace: 'https://open.spotify.com/intl-es/track/57f0ili5EzdZlEaSKcEg8p?si=4a79757d03d94f83', sitio: 'Spotify' } },
  19: { foto: 'fotos/optimizadas/19.jpg', cancion: { titulo: 'Kiss Land · The Weeknd', enlace: 'https://open.spotify.com/intl-es/track/5idmfDT06TjCQ1SPDsa5qh?si=23147637831544c4', sitio: 'Spotify' } },
  20: { foto: 'fotos/optimizadas/20.jpg', cancion: { titulo: 'Try Me · The Weeknd', enlace: 'https://open.spotify.com/intl-es/track/4ppTAJUbNXELZcoUaL90wo?si=82f45ea7b4f64604', sitio: 'Spotify' } },
  21: { foto: 'fotos/optimizadas/21.jpg', cancion: { titulo: 'Hurt You · The Weeknd, Gesaffelstein', enlace: 'https://open.spotify.com/intl-es/track/6QdnKD1zwEgyOWtkrdzlOF?si=c2330bf5442747f0', sitio: 'Spotify' } },
  22: { foto: 'fotos/optimizadas/22.jpg', cancion: { titulo: 'Die For You (Remix) · The Weeknd, Ariana Grande', enlace: 'https://open.spotify.com/intl-es/track/4JNdwEfqwFRiAeEISC8RU8?si=7549174e5c8547a2', sitio: 'Spotify' } },
  23: { foto: 'fotos/optimizadas/23.jpg', cancion: { titulo: 'CARENCIAS DE CORDURA · Milo j, Yami Safdie', enlace: 'https://open.spotify.com/intl-es/track/6QCTo3BaEdkEp0BbbNCVIt?si=cef4a40195434c17', sitio: 'Spotify' } },
  24: { foto: 'fotos/optimizadas/24.jpg', cancion: { titulo: 'One Of The Girls (with JENNIE, Lily Rose Depp) · The Weeknd, JENNIE', enlace: 'https://open.spotify.com/intl-es/track/7CyPwkp0oE8Ro9Dd5CUDjW?si=c3ff6f01c3e947f8', sitio: 'Spotify' } }
};

const ideas = [
  "Si pudiera elegir un sitio donde estar ahora, sería donde estás tú.",
  "Me acuerdo de tu risa y se me arregla el día. Así, sin más.",
  "Daría lo que fuera por oírte decir mi nombre ahora mismo, en voz baja.",
  "Eres lo mejor que me ha pasado.",
  "A veces me quedo mirando tus mensajes y se me va el tiempo sin darme cuenta.",
  "Cuando pasa algo bueno, lo primero que hago es pensar en contártelo.",
  "No sé si se puede querer a alguien tanto desde tan lejos. Parece que sí.",
  "Contigo hasta lo cotidiano tiene gracia. No sé cómo lo haces.",
  "Cada día que hablamos me quedo con ganas de un rato más.",
  "Si esto fuera una carta, aquí iría un beso.",
  "Te quiero con la calma de saber que estás, aunque estés lejos.",
  "Otro mes más contigo haciéndome la persona más feliz del mundo, te amo princesa.",
  "Nada me sale igual cuando no estás. Ni el café.",
  "Mitad del calendario y ya te he escrito cosas que no le he dicho a nadie.",
  "Contigo no tengo que explicar nada: se entiende solo.",
  "Pienso en ti cuando me levanto y cuando me acuesto. En medio, también.",
  "Pienso en el día que te vea y me pongo nerviosa como la primera vez.",
  "Me gustan las cosas que te importan y cómo las cuentas.",
  "Me tienes pensando en el futuro, y eso hacía mucho que no me pasaba.",
  "Eres la persona con la que quiero aburrirme todos los días.",
  "Ojalá estuvieras aquí para nada en concreto. Solo para estar.",
  "No hay día en que no me acuerde de lo que siento por ti.",
  "Casi. Mañana es el último y lo he guardado para lo mejor.",
  "Te amo."
];

const CLAVE = 'adviento-' + CONFIG.anio;
const UN_DIA = 86400000;

const grid = document.getElementById('grid');
const dialog = document.getElementById('dia');
const titulo = document.getElementById('dia-titulo');
const texto = document.getElementById('dia-texto');
const bichoDialogo = document.getElementById('dia-bicho');
const fotoCaja = document.getElementById('dia-foto-caja');
const fotoDia = document.getElementById('dia-foto');
const cancionCaja = document.getElementById('dia-cancion');
const cancionTitulo = document.getElementById('dia-cancion-titulo');
const audioDia = document.getElementById('dia-audio');
const spotifyDia = document.getElementById('dia-spotify');
const cancionEnlace = document.getElementById('dia-cancion-link');

/* Si el archivo no existe, se esconde en vez de dejar el icono roto. */
if (fotoDia) {
  fotoDia.addEventListener('error', function () {
    if (fotoCaja) fotoCaja.hidden = true;
  });
}

if (audioDia) {
  audioDia.addEventListener('error', function () {
    audioDia.hidden = true;
  });
}

/* Días con animalito: se asoma en la casilla y en el diálogo. */
const BICHOS = { 4: 'rana', 7: 'pato', 12: 'rana', 15: 'pato', 20: 'rana', 23: 'pato' };
const estado = document.getElementById('estado');
const mes = document.getElementById('mes');
const h1 = document.querySelector('h1');

/* Reloj de pared en la zona de CONFIG, para que abra a su medianoche. */
function ahora() {
  try {
    const partes = new Intl.DateTimeFormat('en-GB', {
      timeZone: CONFIG.zona,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23'
    }).formatToParts(new Date());
    const valor = (tipo) => Number(partes.find((p) => p.type === tipo).value);
    return Date.UTC(valor('year'), valor('month') - 1, valor('day'), valor('hour'), valor('minute'));
  } catch (error) {
    return Date.now();
  }
}

function fechaDeApertura(dia) {
  return Date.UTC(CONFIG.anio, 11, dia);
}

function disponible(dia) {
  return ahora() >= fechaDeApertura(dia);
}

function diasHasta(fecha) {
  return Math.max(0, Math.ceil((fecha - ahora()) / UN_DIA));
}

function leerAbiertas() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE) || '[]');
    return new Set(Array.isArray(guardado) ? guardado : []);
  } catch (error) {
    return new Set();
  }
}

function guardarAbiertas(abiertas) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify([...abiertas]));
  } catch (error) {
    /* sin almacenamiento: se abre igual, solo no se recuerda */
  }
}

const abiertas = leerAbiertas();

function cuantasDisponibles() {
  let total = 0;
  for (let dia = 1; dia <= ideas.length; dia++) {
    if (disponible(dia)) total++;
  }
  return total;
}

function textoEstado(disponibles) {
  if (ahora() < fechaDeApertura(1)) {
    const faltan = diasHasta(fechaDeApertura(1));
    return faltan === 1 ? 'Empieza mañana. Ya casi.' : 'Empieza en ' + faltan + ' días. Paciencia mi morsita.';
  }

  if (disponibles >= ideas.length) {
    return 'Ya están todas. ' + abiertas.size + ' de ' + ideas.length + ' abiertas.';
  }

  if (abiertas.has(disponibles)) {
    return 'Casilla ' + disponibles + ' abierta. Mañana hay otra.';
  }

  return 'Te toca la casilla ' + disponibles + '. Ábrela cuando quieras.';
}

function actualizarEstado(disponibles) {
  if (estado) estado.textContent = textoEstado(disponibles);
}

function marcarAbierta(boton, dia) {
  abiertas.add(dia);
  boton.classList.add('is-open');
  boton.classList.remove('is-today');
  boton.setAttribute('aria-label', 'Día ' + dia + ', ya abierto');
  guardarAbiertas(abiertas);
}

/* Convierte un enlace de Spotify (con o sin ?si=) en reproductor. */
function embedSpotify(enlace) {
  const coincide = String(enlace || '').match(
    /open\.spotify\.com\/(?:intl-[a-z-]+\/)?(track|album|playlist|episode|artist)\/([A-Za-z0-9]+)/
  );
  if (!coincide) return null;
  const tipo = coincide[1];
  const alto = tipo === 'track' ? 152 : tipo === 'episode' ? 232 : 380;
  return { url: 'https://open.spotify.com/embed/' + tipo + '/' + coincide[2] + '?theme=0', alto: alto };
}

function limpiarMedia() {
  if (spotifyDia) {
    spotifyDia.hidden = true;
    spotifyDia.removeAttribute('src');
  }
  if (audioDia) {
    audioDia.pause();
    audioDia.removeAttribute('src');
    audioDia.hidden = true;
  }
  if (fotoCaja) {
    fotoCaja.hidden = true;
    fotoDia.removeAttribute('src');
    fotoDia.alt = '';
  }
  if (cancionCaja) {
    cancionCaja.hidden = true;
    cancionTitulo.textContent = '';
    cancionEnlace.hidden = true;
    cancionEnlace.removeAttribute('href');
  }
}

function pintarMedia(dia) {
  const media = dia ? MEDIA[dia] : null;
  if (!media) return;

  if (media.foto && fotoCaja) {
    fotoDia.src = media.foto;
    fotoDia.alt = media.fotoAlt || 'Recuerdo del día ' + dia;
    fotoCaja.hidden = false;
  }

  if (media.audio && audioDia) {
    audioDia.src = media.audio;
    audioDia.hidden = false;
  }

  if (media.cancion && cancionCaja) {
    cancionCaja.hidden = false;
    cancionTitulo.textContent = media.cancion.titulo || 'La canción del día';
    if (media.cancion.enlace) {
      const spotify = embedSpotify(media.cancion.enlace);
      if (spotify && spotifyDia) {
        spotifyDia.src = spotify.url;
        spotifyDia.height = spotify.alto;
        spotifyDia.hidden = false;
      }
      cancionEnlace.href = media.cancion.enlace;
      cancionEnlace.textContent = media.cancion.sitio ? 'Escuchar en ' + media.cancion.sitio : 'Escuchar la canción';
      cancionEnlace.hidden = false;
    }
  }
}

function abrirDialogo(cabecera, cuerpo, dia, bicho) {
  titulo.textContent = cabecera;
  texto.textContent = cuerpo;
  limpiarMedia();
  pintarMedia(dia);

  if (bichoDialogo) {
    if (bicho) {
      bichoDialogo.src = bicho + '.svg';
      bichoDialogo.alt = bicho;
      bichoDialogo.hidden = false;
    } else {
      bichoDialogo.hidden = true;
      bichoDialogo.removeAttribute('src');
      bichoDialogo.alt = '';
    }
  }

  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  }
}

if (h1 && CONFIG.nombre) {
  h1.textContent = ideas.length + ' días para ' + CONFIG.nombre;
  document.title = ideas.length + ' días para ' + CONFIG.nombre;
}

if (mes) mes.textContent = 'Diciembre de ' + CONFIG.anio;

const disponibles = cuantasDisponibles();
actualizarEstado(disponibles);

if (grid) {
  for (let dia = 1; dia <= ideas.length; dia++) {
    const numero = dia;
    const boton = document.createElement('button');
    const libre = disponible(numero);
    const yaAbierta = abiertas.has(numero);

    boton.type = 'button';
    boton.className = 'door';
    boton.textContent = String(numero);
    boton.style.setProperty('--i', String(dia));

    if (BICHOS[numero]) {
      const dibujo = document.createElement('img');
      dibujo.className = 'bicho';
      dibujo.src = BICHOS[numero] + '.svg';
      dibujo.alt = '';
      boton.appendChild(dibujo);
    }

    if (!libre) {
      boton.classList.add('is-locked');
      boton.setAttribute('aria-label', 'Casilla ' + numero + ', se abre el ' + numero + ' de diciembre');
    } else if (yaAbierta) {
      boton.classList.add('is-open');
      boton.setAttribute('aria-label', 'Día ' + numero + ', ya abierto');
    } else {
      boton.setAttribute('aria-label', 'Abrir el día ' + numero);
      if (numero === disponibles) boton.classList.add('is-today');
    }

    boton.addEventListener('click', function () {
      if (!libre) {
        const faltan = diasHasta(fechaDeApertura(numero));
        abrirDialogo(
          'Todavía no',
          'Esta casilla se abre el ' + numero + ' de diciembre. ' +
            (faltan === 1 ? 'Falta un día.' : 'Faltan ' + faltan + ' días.')
        );
        return;
      }
      abrirDialogo('Día ' + numero, ideas[numero - 1], numero, BICHOS[numero]);
      marcarAbierta(boton, numero);
      actualizarEstado(disponibles);
    });

    grid.appendChild(boton);
  }
}
