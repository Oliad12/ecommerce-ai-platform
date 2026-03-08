import { ShoppingCartIcon } from "lucide-react";
import { defineType, defineField } from "sanity";

export const cartType = defineType({
  name: "cart",
  title: "Cart",
  type: "document",
  icon: ShoppingCartIcon,

  fields: [
    defineField({
      name: "userEmail",
      title: "User Email",
      type: "string",
      validation: (rule) =>
        rule.required().email().error("Valid email is required"),
    }),
    defineField({
      name: "clerkUserId",
      title: "User ID",
      type: "string",
      readOnly: true,
    }),

    defineField({
      name: "items",
      title: "Cart Items",
      type: "array",
      validation: (rule) =>
        rule.min(1).error("Cart must contain at least one item"),
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "product",
              title: "Product",
              type: "reference",
              to: [{ type: "product" }],
              validation: (rule) => rule.required(),
            }),

            defineField({
              name: "quantity",
              title: "Quantity",
              type: "number",
              initialValue: 1,
              validation: (rule) =>
                rule
                  .required()
                  .min(1)
                  .integer()
                  .error("Quantity must be at least 1"),
            }),

            defineField({
              name: "priceAtTime",
              title: "Price at Time of Adding",
              type: "number",
              description: "Store price snapshot to avoid price change issues",
            }),
          ],
          preview: {
            select: {
              title: "product.name",
              quantity: "quantity",
            },
            prepare({ title, quantity }) {
              return {
                title: title || "Untitled Product",
                subtitle: `Quantity: ${quantity}`,
              };
            },
          },
        },
      ],
    }),
    defineField({
      name: "totalAmount",
      title: "Total Amount",
      type: "number",
      description: "Optional — can be computed on backend",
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
      title: "userEmail",
      itemCount: "items",
    },
    prepare({ title, itemCount }) {
      return {
        title: title || "Guest Cart",
        subtitle: `Items: ${itemCount?.length || 0}`,
      };
    },
  },
});
