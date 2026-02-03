import { defineField, defineType } from "sanity";

export const exerciseType = defineType({
  name: "quickFixExercise",
  title: "Quick Fix Exercise",
  type: "document",
  fields: [
    defineField({
      name: "editorialNotes",
      title: "Instructions Edit",
      type: "string",
      readOnly: true,
      description:
        "Tone: Empathetic. Format: Second person. Objective: To calm the user quickly.",
    }),
    defineField({
      name: "title",
      type: "string",
      title: "Title of the exercise",
    }),
    defineField({
      name: "slug",
      title: " URL Path (slug)",
      type: "slug",
      options: { source: "title" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "type",
      title: "Type",
      type: "string",
      options: {
        list: [
          { title: "Breathing", value: "breathing" },
          { title: "Grounding", value: "grounding" },
        ],
      },
    }),
    defineField({
      name: "durationSeconds",
      title: "Total Duration",
      type: "number",
    }),
    defineField({
      name: "steps",
      title: "Steps",
      type: "array",
      description:
        "Rule: Maximum 150 characters per step. Use action verbs (e.g., Inhale, Observe).",
      of: [
        {
          type: "object",
          fields: [
            { name: "text", type: "text", title: "Instruction" },
            {
              name: "stepDuration",
              type: "number",
              title: "Duration (optional)",
            },
          ],
        },
      ],
    }),
    defineField({
      name: "isActive",
      title: "Activo",
      type: "boolean",
      initialValue: true,
    }),
  ],
});
