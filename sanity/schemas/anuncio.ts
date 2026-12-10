import {defineType, defineField} from 'sanity'
export default defineType({
  name: 'anuncio',
  title: 'Anuncio',
  type: 'document',
  fields: [
    defineField({name: 'titulo', title: 'Título', type: 'string'}),
    defineField({name: 'imagen', title: 'Imagen', type: 'image'}),
    defineField({name: 'enlace', title: 'Enlace', type: 'url'}),
    defineField({name: 'premium', title: 'Premium', type: 'boolean'}),
    defineField({name: 'fechaInicio', title: 'Fecha inicio', type: 'date'}),
    defineField({name: 'fechaFin', title: 'Fecha fin', type: 'date'}),
  ],
})
