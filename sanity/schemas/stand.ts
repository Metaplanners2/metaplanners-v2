import {defineType, defineField} from 'sanity'
export default defineType({
  name: 'stand',
  title: 'Stand',
  type: 'document',
  fields: [
    defineField({name: 'nombre', title: 'Nombre', type: 'string', options: {list: ['Lobby','Suite','Penthouse']}}),
    defineField({name: 'colorPrincipal', title: 'Color principal', type: 'string'}),
    defineField({name: 'textura', title: 'Textura', type: 'string', options: {list: ['madera','mármol','acero','cristal','papel tapiz','alfombra','metálico','color sólido']}}),
    defineField({name: 'fotoInvento', title: 'Foto del invento o estatua', type: 'image'}),
    defineField({name: 'descripcion', title: 'Descripción', type: 'text'}),
  ],
})
