import { UserIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const customerType = defineType({
  name: "customer",
  title: "Customer",
  type: "document",
  icon: UserIcon,
  groups: [
    { name: "details", title: "Customer Details", default: true },
    { name: "stripe", title: "Stripe" },
    { name: "chappa", title: "Chappa" },
  ],
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      group: "details",
      description: "Customer's full name",
      validation: (rule) => rule.required().error("Customer name is required"),
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      group: "details",
      validation: (rule) =>
        rule.required().email().error("A valid email is required"),
    }),
    defineField({
      name: "clerkUserId",
      type: "string",
      group: "details",
      validation: (rule) => rule.required().error("Clerk User ID is required"),
    }),
    defineField({
      name: "stripeCustomerId",
      type: "string",
      group: "stripe",
      readOnly: true,
      description: "Stripe Customer ID for payment processing",
      validation: (rule) =>
        rule.required().error("Stripe Customer ID is required"),
    }),
    defineField({
      name: "chapaCustomerId",
      type: "string",
      group: "chappa",
      readOnly: true,
      description: "Chapa Customer ID for payment processing",
    }),
    defineField({
      name: "createdAt",
      type: "datetime",
      group: "details",
      readOnly: true,
      initialValue: () => new Date().toISOString(),
      description: "Date and time when the customer was created",
    }),
  ],
  preview: {
    select: {
      name: "name",
      email: "email",
      stripeCustomerId: "stripeCustomerId",
    },
    prepare({ name, email, stripeCustomerId }) {
      return {
        title: name ?? email ?? "Unknown Customer",
        subtitle: stripeCustomerId
          ? `${email ?? ""}. ${stripeCustomerId ?? "No Stripe ID"}`
          : (email ?? "No email"),
      };
    },
  },
  orderings: [
    {
      name: "createdAtDesc",
      title: "Created At (Newest First)",
      by: [{ field: "createdAt", direction: "desc" }],
    },
    {
      name: "emailAsc",
      title: "Email (A-Z)",
      by: [{ field: "email", direction: "asc" }],
    },
  ],
});
