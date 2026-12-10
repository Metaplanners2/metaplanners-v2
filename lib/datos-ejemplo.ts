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
