import {
  Package,
  Truck,
  XCircle,
  Clock,
  CreditCard,
  type LucideIcon,
} from "lucide-react";


export type OrderStatus =
  | "pending"
  | "paid"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface OrderStatusConfig {
  value: OrderStatus;
  label: string;
  color: string;
  icon: LucideIcon;
  emoji: string;
  iconColor: string;
  iconBgColor: string;
}

export const ORDER_STATUS_CONFIG: Record<OrderStatus, OrderStatusConfig> = {
  pending: {
    value: "pending",
    label: "Pending",
    color: "text-yellow-500",
    icon: Clock,
    emoji: "⏳",
    iconColor: "text-yellow-500",
    iconBgColor: "bg-yellow-100",
  },

  paid: {
    value: "paid",
    label: "Paid",
    color: "text-green-500",
    icon: CreditCard,
    emoji: "✅",
    iconColor: "text-green-500",
    iconBgColor: "bg-green-100",
  },

  shipped: {
    value: "shipped",
    label: "Shipped",
    color: "text-blue-500",
    icon: Truck,
    emoji: "🚚",
    iconColor: "text-blue-500",
    iconBgColor: "bg-blue-100",
  },

  delivered: {
    value: "delivered",
    label: "Delivered",
    color: "text-green-700",
    icon: Package,
    emoji: "📦",
    iconColor: "text-green-700",
    iconBgColor: "bg-green-200",
  },

  cancelled: {
    value: "cancelled",
    label: "Cancelled",
    color: "text-red-500",
    icon: XCircle,
    emoji: "❌",
    iconColor: "text-red-500",
    iconBgColor: "bg-red-100",
  },
};


export const ORDER_STATUS_VALUES = Object.keys(
  ORDER_STATUS_CONFIG
) as OrderStatus[];

export const ORDER_STATUS_LABELS = [
  { value: "all", label: "All" },
  ...ORDER_STATUS_VALUES.map((value) => ({
    value,
    label: ORDER_STATUS_CONFIG[value].label,
  })),
] as const;

export const ORDER_STATUS_SANITY_LIST = ORDER_STATUS_VALUES.map((value) => ({
  title: ORDER_STATUS_CONFIG[value].label,
  value,
}));

export const getOrderStatus = (
  status?: string | null
): OrderStatusConfig =>
  ORDER_STATUS_CONFIG[status as OrderStatus] ??
  ORDER_STATUS_CONFIG.pending;

export const getOrderStatusEmoji = (
  status?: string | null
): string => {
  const config = getOrderStatus(status);
  return `${config.emoji} ${config.label}`;
};
