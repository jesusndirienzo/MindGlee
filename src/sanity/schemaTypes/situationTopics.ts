import { defineField, defineType } from "sanity";

export const situationTopics = defineType({
  name: "situationTopics",
  title: "Situation Topics",
  type: "document",
  fields: [
    defineField({
      name: "name",
      type: "string",
    }),
    defineField({
      name: "title",
      type: "string",
    }),
  ],
});