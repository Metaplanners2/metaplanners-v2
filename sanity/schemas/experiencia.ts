import {defineType, defineField} from 'sanity'
export default defineType({
  name: 'experiencia',
  title: 'Experiencia para eventos',
  type: 'document',
  fields: [
    defineField({name: 'nombre', title: 'Nombre', type: 'string'}),
    defineField({name: 'destino', title: 'Destino', type: 'string'}),
    defineField({name: 'descripcion', title: 'Descripción', type: 'text'}),
    defineField({name: 'capacidadMaxima', title: 'Capacidad máxima (personas)', type: 'number'}),
    defineField({name: 'correo', title: 'Correo', type: 'string'}),
    defineField({name: 'telefono', title: 'Teléfono', type: 'string'}),
    defineField({name: 'sitioWeb', title: 'Sitio web', type: 'url'}),
  ],
})
