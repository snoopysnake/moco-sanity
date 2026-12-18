import { defineArrayMember, defineField, defineType } from 'sanity'

export const eventType = defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: { source: 'title' },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'startDate',
      type: 'date',
      validation: (r) => r.required()
    }),
    defineField({
      name: 'endDate',
      type: 'date',
      description: 'Leave blank for single-day events',
      validation: (r) => r.min(r.valueOfField('startDate')),
    }),
    defineField({
      name: 'media',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [defineField({ name: 'alt', type: 'string' })],
        }),
      ],
    }),
    defineField({
      name: 'link',
      title: 'Event Page',
      type: 'url',
      validation: (r) => r.uri({ scheme: ['http', 'https'] }),
    })
  ],
})