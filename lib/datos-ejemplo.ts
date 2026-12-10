import type {Proveedor} from './sanity'

/**
 * Datos de ejemplo: solo se muestran si Sanity está vacío.
 * Los 6 primeros son las Recomendaciones de la semana reales de
 * metaplanners.com.mx (nombres, destinos y descripciones de la página).
 * Sus cifras de habitaciones/salones son solo las que ya estaban
 * publicadas en su ficha de Metaplanners; donde no se conoce el dato,
 * el campo queda vacío y la tarjeta simplemente no lo muestra.
 * Los marcados con ejemplo: true son inventados para la presentación
 * y hay que reemplazarlos por los datos reales en Sanity.
 */
export const PROVEEDORES_EJEMPLO: Proveedor[] = [
  {
    nombre: 'Hotel Real de Minas San Miguel de Allende',
    categoria: 'Hoteles', destino: 'San Miguel de Allende, Guanajuato', zona: 'Centro',
    cadena: 'Independiente', descripcion: 'Eventos a pasos del corazón de San Miguel.',
    descripcionLarga: 'Hotel Real de Minas San Miguel de Allende, en el corazón de San Miguel de Allende, Guanajuato, a pasos de su centro histórico. Un hotel de 5 estrellas con 214 habitaciones, 7 salones y un salón grande de 594 m² para hasta 400 personas en montaje escuela, con jardines para eventos, alberca, gym, spa y centro de negocios. Ideal para convenciones, congresos y bodas que buscan el encanto colonial de San Miguel con la capacidad de un gran hotel.',
    habitaciones: 214, sencillas: 37, dobles: 177, suites: 10, salones: 7,
    m2: 500, m2SalonGrande: 594, altura: 3, montajeEscuela: 400,
    servicios: ['Jardines para eventos', 'Alberca', 'Gym', 'Spa', 'Centro de negocios'],
    correo: 'info@realdeminas.com', telefono: '415 152 2626',
    sitioWeb: 'https://www.realdeminas.com', esParaGrupos: true, recomendado: true,
    color: 'linear-gradient(135deg,#5b2a86,#f58220)',
  },
  {
    nombre: 'Devossion by Live Aqua Playa del Carmen',
    categoria: 'Hoteles', destino: 'Playa del Carmen, Quintana Roo', zona: 'Playa del Carmen',
    cadena: 'Grupo Posadas', descripcion: 'Convenciones y reuniones en un exclusivo resort solo adultos.',
    habitaciones: 313, sencillas: 198, dobles: 115, suites: 35, salones: 3,
    m2: 531, altura: 4.8, montajeEscuela: 324,
    servicios: ['Jardines para eventos', 'Alberca', 'Gym', 'Spa'],
    correo: 'grupos@posadas.com', telefono: '01 800 253 32 45',
    sitioWeb: 'https://www.fiestamericana.com', esParaGrupos: true, recomendado: true,
    color: 'linear-gradient(135deg,#1d2a5e,#5b2a86)',
  },
  {
    nombre: 'Atelier Playa Mujeres',
    categoria: 'Hoteles', destino: 'Playa Mujeres, Quintana Roo',
    descripcion: 'Lujo todo incluido para incentivos frente al Caribe.',
    esParaGrupos: true, recomendado: true,
    color: 'linear-gradient(135deg,#0e7c7b,#f58220)',
  },
  {
    nombre: 'El Santuario Resort & Spa',
    categoria: 'Hoteles', destino: 'Valle de Bravo, Estado de México',
    descripcion: 'Retiros y grupos con vistas únicas de Valle de Bravo.',
    esParaGrupos: true, recomendado: true,
    color: 'linear-gradient(135deg,#2e7d32,#5b2a86)',
  },
  {
    nombre: 'Hacienda del Mar Los Cabos',
    categoria: 'Hoteles', destino: 'Los Cabos, Baja California Sur',
    descripcion: 'Eventos frente al mar con auténtica esencia mexicana.',
    esParaGrupos: true, recomendado: true,
    color: 'linear-gradient(135deg,#c05621,#1d2a5e)',
  },
  {
    nombre: 'Jardines de México',
    categoria: 'Terrazas', destino: 'Morelos',
    descripcion: 'Espacio para eventos (venue). Eventos extraordinarios rodeados de jardines únicos en México.',
    correo: 'italiabenitez.jdm@gmail.com', telefono: '55 4348 0551',
    esParaGrupos: true, recomendado: true,
    color: 'linear-gradient(135deg,#558b2f,#f58220)',
  },
  {
    nombre: 'Hotel Marbella Cancún',
    categoria: 'Hoteles', destino: 'Cancún, Quintana Roo', zona: 'Zona Hotelera',
    cadena: 'Ejemplo', descripcion: 'Hotel de ejemplo para convención de 500 personas frente al mar.',
    habitaciones: 350, suites: 20, salones: 5, m2: 1200, montajeEscuela: 700,
    servicios: ['Alberca', 'Gym', 'Spa', 'Centro de negocios'],
    correo: 'grupos@ejemplo.mx', telefono: '998 000 0000',
    sitioWeb: 'https://metaplanners.com.mx', esParaGrupos: true, ejemplo: true,
    color: 'linear-gradient(135deg,#0277bd,#5b2a86)',
  },
  {
    nombre: 'Hotel Centro CDMX',
    categoria: 'Hoteles', destino: 'Ciudad de México, CDMX', zona: 'Centro Histórico',
    cadena: 'Ejemplo', descripcion: 'Hotel de ejemplo para reuniones y congresos en el Centro Histórico.',
    habitaciones: 180, suites: 12, salones: 4, m2: 600, montajeEscuela: 250,
    servicios: ['Centro de negocios', 'Terraza'],
    correo: 'eventos@ejemplo.mx', telefono: '55 0000 0000',
    sitioWeb: 'https://metaplanners.com.mx', esParaGrupos: true, ejemplo: true,
    color: 'linear-gradient(135deg,#6a1b9a,#f58220)',
  },
  {
    nombre: 'Tour en catamarán Los Cabos',
    categoria: 'Experiencias para eventos', destino: 'Los Cabos, Baja California Sur',
    descripcion: 'Experiencia de ejemplo para grupos pequeños: paseo en catamarán al atardecer.',
    capacidadMaxima: 80,
    correo: 'experiencias@ejemplo.mx', telefono: '624 000 0000',
    sitioWeb: 'https://metaplanners.com.mx', esParaGrupos: true, ejemplo: true,
    color: 'linear-gradient(135deg,#00838f,#f58220)',
  },
  {
    nombre: 'Florería Jardín Seco',
    categoria: 'Florerías', destino: 'Ciudad de México, CDMX',
    descripcion: 'Decoración floral de ejemplo para eventos. No se cuenta por volumen ni por persona.',
    correo: 'flores@ejemplo.mx', telefono: '55 1111 1111',
    sitioWeb: 'https://metaplanners.com.mx', esParaGrupos: false, ejemplo: true,
    color: 'linear-gradient(135deg,#ad1457,#f58220)',
  },
]

/**
 * Contenido del stand de muestra — todo es de ejemplo y se reemplaza
 * por los datos reales de cada hotel en Sanity (ver README):
 * galería de 10 fotos, videos de YouTube, PDFs, redes sociales y
 * descripción larga. Las fotos son de Unsplash (hoteles genéricos).
 */
export type FotoStand = {src: string; titulo: string}

const U = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`

export const GALERIA_HOTEL_EJEMPLO: FotoStand[] = [
  {src: U('photo-1566073771259-6a8506099945'), titulo: 'Alberca y jardines del hotel'},
  {src: U('photo-1582719508461-905c673771fd'), titulo: 'Habitación con vista'},
  {src: U('photo-1571896349842-33c89424de2d'), titulo: 'Alberca al atardecer'},
  {src: U('photo-1542314831-068cd1dbfeeb'), titulo: 'Fachada del hotel'},
  {src: U('photo-1520250497591-112f2f40a3f4'), titulo: 'Alberca principal'},
  {src: U('photo-1445019980597-93fa8acb246c'), titulo: 'Habitación doble'},
  {src: U('photo-1551882547-ff40c63fe5fa'), titulo: 'Terraza y jardines'},
  {src: U('photo-1578683010236-d716f9a3f461'), titulo: 'Habitación suite'},
  {src: U('photo-1611892440504-42a792e24d32'), titulo: 'Habitación con escritorio'},
  {src: U('photo-1584132967334-10e028bd69f7'), titulo: 'Villa con alberca privada'},
]

export const FOTOS_PANTALLA_CENTRAL: FotoStand[] = [
  {src: '/stands/stand-muestra.jpg', titulo: 'Pantalla central — vista del stand completo'},
  {src: U('photo-1566073771259-6a8506099945'), titulo: 'Pantalla central — close-up: alberca del hotel'},
  {src: U('photo-1542314831-068cd1dbfeeb'), titulo: 'Pantalla central — close-up: fachada del hotel'},
]

export const FOTOS_PANTALLA_LATERAL: FotoStand[] = [
  {src: U('photo-1582719508461-905c673771fd'), titulo: 'Pantalla lateral — close-up: habitación'},
  {src: U('photo-1578683010236-d716f9a3f461'), titulo: 'Pantalla lateral — close-up: suite'},
  {src: U('photo-1571896349842-33c89424de2d'), titulo: 'Pantalla lateral — close-up: alberca al atardecer'},
]

export type VideoStandEjemplo = {titulo: string; pantalla: 'Pantalla central' | 'Pantalla lateral'; youtubeId: string; url: string}

export const VIDEOS_STAND_EJEMPLO: VideoStandEjemplo[] = [
  {titulo: 'Recorrido por el stand', pantalla: 'Pantalla central', youtubeId: 'jNQXAC9IVRw', url: 'https://www.youtube.com/watch?v=jNQXAC9IVRw'},
  {titulo: 'El hotel en video', pantalla: 'Pantalla lateral', youtubeId: 'aqz-KE-bpKQ', url: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ'},
]

export const PDFS_STAND_EJEMPLO = [
  {titulo: 'Folleto del hotel (PDF)', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testsuite/resources/pdf/dummy.pdf'},
  {titulo: 'Salones y capacidades (PDF)', url: 'https://www.w3.org/WAI/ER/tests/xhtml/testsuite/resources/pdf/dummy.pdf'},
]

export const REDES_STAND_EJEMPLO = {
  facebook: 'https://www.facebook.com/hotelrealdeminas',
  instagram: 'https://www.instagram.com/hotelrealdeminas',
}

export const IMAGEN_FRONTAL_STAND = '/stands/stand-muestra.jpg'
