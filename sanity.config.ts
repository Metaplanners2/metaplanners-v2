import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {schemaTypes} from './sanity/schemas'

export default defineConfig({
  name: 'metaplanners-2',
  title: 'Metaplanners 2',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'tu-project-id-aqui',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  plugins: [structureTool()],
  schema: {types: schemaTypes},
})
