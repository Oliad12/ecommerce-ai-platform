import { PackageIcon } from "@sanity/icons";
import { defineType, defineField} from "sanity";
import { MATERIALS_SANITY_LIST, COLORS_SANITY_LIST } from "../../lib/filter";

export const productType = defineType({
  name: "product",
  title: "Product",
  type: "document",
  icon: PackageIcon,

  groups: [
    { name: "basic", title: "Basic Info", default: true },
    { name: "details", title: "Product Details" },
    { name: "media", title: "Media" },
    { name: "inventory", title: "Inventory" },
    { name: "organization", title: "Category" },
    { name: "seo", title: "SEO" },
    { name: "tags", title: "Keywords" },
  ],

  fields: [
    // Basic Info
    defineField({
      name: "name",
      title: "Product Name",
      type: "string",
      group: "details",
      validation: (rule) => rule.required().error("Product name is required"),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      group: "basic",
      options: { source: "name", maxLength: 96 },
      validation: (rule) => rule.required().error("Slug is required"),
    }),
    defineField({
      name: "price",
      title: "Price",
      type: "number",
      group: "basic",
      validation: (rule) => [
        rule.required().error("Price is required"),
        rule.min(0).error("Price must be positive"),
      ],
    }),
    defineField({
      name: "currency",
      title: "Currency",
      type: "string",
      group: "basic",
      options: { list: ["USD", "ETB"], layout: "dropdown" },
      initialValue: "ETB",
    }),
    defineField({
      name: "sku",
      title: "SKU / Product Code",
      type: "string",
      group: "inventory",
      description: "Unique product identifier",
    }),

    // Product Details
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
      group: "details",
      validation: (rule) => rule.required().error("Description is required"),
    }),
    defineField({
      name: "assemblyRequired",
      title: "Assembly Required",
      type: "boolean",
      group: "details",
      initialValue: false,
       description: "Does this product require assembly?",
    }),
    defineField({
      name: "dimensions",
      title: "Dimensions",
      type: "string",
      group: "details",
      description: "Example: 120cm x 80cm x 75cm",
    }),
    defineField({
      name: "reviews",
      title: "Reviews",
      type: "array",
      group: "details",
      of: [{ type: "reference", to: [{ type: "review" }] }],
    }),
    // Organization
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
      group: "organization",
      validation: (rule) => rule.required().error("Category is required"),
    }),
    defineField({
      name: "material",
      title: "Material",
      type: "string",
      group: "organization",
      options: { list: MATERIALS_SANITY_LIST, layout: "dropdown" },
    }),
    defineField({
      name: "color",
      title: "Color",
      type: "string",
      group: "organization",
      options: { list: COLORS_SANITY_LIST, layout: "dropdown" },
    }),

    // Media
    defineField({
      name: "images",
      title: "Product Images",
      type: "array",
      group: "media",
      of: [
        {
          type: "image",
          options: { hotspot: true },
        },
      ],
      validation: (rule) =>
        rule.min(1).error("At least one product image is required"),
    }),

    defineField({
      name: "stock",
      title: "Stock Quantity",
      type: "number",
      group: "inventory",
      initialValue: 0,
      validation: (rule) =>
        rule.required().min(0).integer().error("Stock must be a non-negative integer"),
    }),
    defineField({
      name: "featured",
      type: "boolean",
      group: "inventory",
      initialValue: false,
      description: "Show on homepage and promotions",
    }),
    defineField({
      name: "seoTitle",
      title: "SEO Title",
      type: "string",
      group: "seo",
      validation: (rule) => rule.max(60).warning("Recommended under 60 characters"),
    }),
    defineField({
      name: "seoDescription",
      title: "SEO Description",
      type: "text",
      rows: 3,
      group: "seo",
      validation: (rule) =>
        rule.max(160).warning("Recommended under 160 characters"),
    }),
    defineField({
      name: "tags",
      title: "Keywords",
      type: "array",
      group: "tags",
      of: [{ type: "string" }],
      description: "Keywords to improve search and filtering",
    }),

    defineField({
      name: "createdAt",
      title: "Created At",
      type: "datetime",
      readOnly: true,
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: "updatedAt",
      title: "Updated At",
      type: "datetime",
      readOnly: true,
    }),
  ],

  preview: {
    select: {
      title: "name",
      subtitle: "category.title",
      media: "images.0",
      price: "price",
    },
    prepare({ title, subtitle, media, price }) {
      return {
        title,
        subtitle: `${subtitle ? subtitle + " • " : ""} £${price ?? 0}`,
        media,
      };
    },
  },
});
