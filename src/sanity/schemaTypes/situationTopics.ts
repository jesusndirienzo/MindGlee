export default {
  name: 'situationTopic',
  title: 'Situation Topic',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Name',
      type: 'string',
    },
    {
      name: 'title', 
      title: 'Title',
      type: 'string',
    },
    {
      name: 'slug', 
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
    },
  ],
}