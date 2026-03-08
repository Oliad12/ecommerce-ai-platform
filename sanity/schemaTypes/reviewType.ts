import { StarIcon } from "@sanity/icons";
import { defineType, defineField } from "sanity";

export const reviewType = defineType({
  name: "review",
  title: "Review",
  type: "document",
  icon: StarIcon ,
  fields: [
    defineField({
      name: "product",
      type: "reference",
      to: [{ type: "product" }],
      validation: (r) => r.required(),
    }),
    defineField({
      name: "customerName",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "rating",
      type: "number",
      validation: (r) => r.required().min(1).max(5),
    }),
    defineField({ 
      name: "comment", 
      type: "text" }),
    defineField({ 
      name: "approved", 
      type: "boolean", 
      initialValue: false }),
    defineField({
      name: "createdAt",
      type: "datetime",
      readOnly: true,
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: { 
    select: { 
      title: "customerName",
      subtitle: "product.name" } },
});
