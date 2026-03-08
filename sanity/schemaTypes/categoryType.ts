import { TagIcon } from "@sanity/icons";
import { defineType, defineField } from "sanity";

export const categoryType = defineType({
  name: "category",
  title: "Category",
  type: "document",
  icon: TagIcon,

  groups: [
    { name: "details", title: "Category Details", default: true },
    { name: "structure", title: "Structure" },
    { name: "style", title: "Media" },
    { name: "seo", title: "SEO" },
  ],

  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      group: "details",
      validation: (rule) =>
        rule.required().min(2).error("Category title is required"),
    }),
    defineField({
      name: "slug",
      type: "slug",
      group: "details",
      options: { source: "title", maxLength: 96 },
      validation: (rule) =>
        rule.required().error("Slug is required for URL generation"),
    }),
    defineField({
      name: "priority",
      type: "number",
      group: "details",
      description: "Lower number = appears first",
      initialValue: 0,
    }),
    defineField({
      name: "image",
      type: "image",
      group: "style",
      description: "Category thumbinal image",
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "seoTitle",
      title: "SEO Title",
      type: "string",
      group: "seo",
      validation: (rule) =>
        rule.max(60).warning("Recommended under 60 characters"),
    }),
    defineField({
      name: "seoDescription",
      title: "SEO Description",
      type: "text",
      group: "seo",
      rows: 3,
      validation: (rule) =>
        rule.max(160).warning("Recommended under 160 characters"),
    }),
    defineField({
      name: "createdAt",
      title: "Created At",
      type: "datetime",
      readOnly: true,
      initialValue: () => new Date().toISOString(),
      group: "details",
    }),
  ],

  preview: {
    select: { title: "name", subtitle: "parent.name", media: "image" },
    prepare({ title, subtitle, media }) {
      return {
        title,
        subtitle: subtitle ? `Parent: ${subtitle}` : "Category",
        media,
      };
    },
  },

  orderings: [
    {
      name: "priorityAsc",
      title: "Priority (Lowest First)",
      by: [{ field: "priority", direction: "asc" }],
    },
    {
      name: "titleAsc",
      title: "Title (A-Z)",
      by: [{ field: "name", direction: "asc" }],
    },
    {
      name: "titleDesc",
      title: "Title (Z-A)",
      by: [{ field: "name", direction: "desc" }],
    },
    {
      name: "createdAtDesc",
      title: "Newest First",
      by: [{ field: "createdAt", direction: "desc" }],
    },
  ],
});
