import {
  HomeIcon,
  CarIcon,
  TableIcon,
  SofaIcon,
  BedIcon,
  LampIcon,
  PackageIcon,
  HeartIcon,
  StarIcon,
  LucideIcon,
} from "lucide-react";

export type ProductCategory =
  | "living_room"
  | "bedroom"
  | "dining_room"
  | "office"
  | "lighting"
  | "decor"
  | "outdoor"
  | "storage"
  | "accessories";

export interface ProductCategoryConfig {
  value: ProductCategory;
  label: string;
  color: string;
  icon: LucideIcon;
  emoji: string;
  iconColor: string;
  iconBgColor: string;
}

export const PRODUCT_CATEGORY_CONFIG: Record<ProductCategory, ProductCategoryConfig> =
  {
    living_room: {
      value: "living_room",
      label: "Living Room",
      color: "text-blue-500",
      icon: SofaIcon,
      emoji: "🛋️",
      iconColor: "text-blue-500",
      iconBgColor: "bg-blue-100",
    },
    bedroom: {
      value: "bedroom",
      label: "Bedroom",
      color: "text-purple-500",
      icon: BedIcon,
      emoji: "🛏️",
      iconColor: "text-purple-500",
      iconBgColor: "bg-purple-100",
    },
    dining_room: {
      value: "dining_room",
      label: "Dining Room",
      color: "text-green-500",
      icon: TableIcon,
      emoji: "🍽️",
      iconColor: "text-green-500",
      iconBgColor: "bg-green-100",
    },
    office: {
      value: "office",
      label: "Office",
      color: "text-yellow-500",
      icon: CarIcon,
      emoji: "💼",
      iconColor: "text-yellow-500",
      iconBgColor: "bg-yellow-100",
    },
    lighting: {
      value: "lighting",
      label: "Lighting",
      color: "text-orange-500",
      icon: LampIcon,
      emoji: "💡",
      iconColor: "text-orange-500",
      iconBgColor: "bg-orange-100",
    },
    decor: {
      value: "decor",
      label: "Decor",
      color: "text-pink-500",
      icon: PackageIcon,
      emoji: "🎨",
      iconColor: "text-pink-500",
      iconBgColor: "bg-pink-100",
    },
    outdoor: {
      value: "outdoor",
      label: "Outdoor",
      color: "text-teal-500",
      icon: HomeIcon,
      emoji: "🏡",
      iconColor: "text-teal-500",
      iconBgColor: "bg-teal-100",
    },
    storage: {
      value: "storage",
      label: "Storage",
      color: "text-gray-700",
      icon: StarIcon,
      emoji: "📦",
      iconColor: "text-gray-700",
      iconBgColor: "bg-gray-200",
    },
    accessories: {
      value: "accessories",
      label: "Accessories",
      color: "text-red-500",
      icon: HeartIcon,
      emoji: "❤️",
      iconColor: "text-red-500",
      iconBgColor: "bg-red-100",
    },
  };
export const PRODUCT_CATEGORIES = Object.keys(
  PRODUCT_CATEGORY_CONFIG
) as ProductCategory[];

export const PRODUCT_CATEGORY_LABELS = [
  { value: "all", label: "All" },
  ...PRODUCT_CATEGORIES.map((value) => ({
    value,
    label: PRODUCT_CATEGORY_CONFIG[value].label,
  })),
];

export const MATERIALS_SANITY_LIST = [
  { title: "Wood", value: "wood" },
  { title: "Metal", value: "metal" },
  { title: "Fabric", value: "fabric" },
  { title: "Leather", value: "leather" },
  { title: "Glass", value: "glass" },
  { title: "Plastic", value: "plastic" },
  { title: "Rattan", value: "rattan" },
  { title: "Marble", value: "marble" },
];

export const COLORS_SANITY_LIST = [
  { title: "Black", value: "black" },
  { title: "White", value: "white" },
  { title: "Gray", value: "gray" },
  { title: "Beige", value: "beige" },
  { title: "Brown", value: "brown" },
  { title: "Blue", value: "blue" },
  { title: "Green", value: "green" },
  { title: "Yellow", value: "yellow" },
  { title: "Red", value: "red" },
  { title: "Natural", value: "natural" },
];

export const getProductCategory = (
  category?: string | null
): ProductCategoryConfig =>
  PRODUCT_CATEGORY_CONFIG[category as ProductCategory] ??
  PRODUCT_CATEGORY_CONFIG.living_room;

export const getProductCategoryEmoji = (category?: string | null): string => {
  const config = getProductCategory(category);
  return `${config.emoji} ${config.label}`;
};
