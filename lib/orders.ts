// Order steps shown in the admin (client safe). Must match the check on orders.status in supabase/migrations.
export type OrderStatus =
  "verifying" | "new" | "cooking" | "on_the_way" | "delivered" | "cancelled";

export const STATUS: Record<OrderStatus, { label: string; next?: OrderStatus; action?: string }> = {
  // Online payments only: staff compare the receipt with their account first.
  verifying: { label: "Check payment", next: "new", action: "Payment received" },
  new: { label: "New", next: "cooking", action: "Start cooking" },
  cooking: { label: "Cooking", next: "on_the_way", action: "Send for delivery" },
  on_the_way: { label: "On the way", next: "delivered", action: "Mark delivered" },
  delivered: { label: "Delivered" },
  cancelled: { label: "Cancelled" },
};

/** The number people see: database ids start at 1001, shown as 0001. */
export const orderNumber = (id: number) => String(id - 1000).padStart(4, "0");
