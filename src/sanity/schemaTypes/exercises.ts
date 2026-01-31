import { defineField, defineType } from "sanity";

export const exerciseType = defineType({
  name: "exercise",
  title: "Exercise",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      title: "Title",
    }),
    defineField({
      name: "isActive",
      type: "boolean",
      title: "Is Active?",
      initialValue: true,
    }),
  ],
});
