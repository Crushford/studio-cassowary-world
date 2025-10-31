import {defineField, defineType} from 'sanity'

export const secretTechnicalDocumentType = defineType({
  name: 'secretTechnicalDocument',
  title: 'Secret Technical Document',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule: any) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (rule: any) => rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Header Image',
      type: 'image',
    }),
    defineField({
      name: 'markdown',
      title: 'Markdown Body',
      type: 'markdown',
      validation: (rule: any) => rule.required(),
    }),
  ],
})
