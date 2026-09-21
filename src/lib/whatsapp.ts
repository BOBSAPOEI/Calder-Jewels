import { CartItem } from "./types";
import { formatIDR } from "./products";

export const ADMIN_WHATSAPP_NUMBER = "6281234567890";

export type CheckoutDetails = {
  name: string;
  phone: string;
  address: string;
  notes?: string;
};

export function buildOrderMessage(items: CartItem[], details: CheckoutDetails) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const lines = [
    "Halo Calder Jewels, saya ingin memesan:",
    "",
    ...items.map(
      (item, i) =>
        `${i + 1}. ${item.name} (${item.material}, Ukuran ${item.size}) x${item.quantity} — ${formatIDR(
          item.price * item.quantity
        )}`
    ),
    "",
    `Subtotal: ${formatIDR(subtotal)}`,
    "",
    `Nama: ${details.name}`,
    `No. HP: ${details.phone}`,
    `Alamat: ${details.address}`,
  ];

  if (details.notes) {
    lines.push(`Catatan: ${details.notes}`);
  }

  return lines.join("\n");
}

export function buildWhatsAppLink(items: CartItem[], details: CheckoutDetails) {
  const message = buildOrderMessage(items, details);
  return `https://wa.me/${ADMIN_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
