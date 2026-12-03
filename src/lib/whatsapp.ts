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
        `${i + 1}. ${item.name} (${item.material}, Ukuran ${item.size}${item.engraving ? `, Grafir "${item.engraving}"` : ""}) x${item.quantity} — ${formatIDR(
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

export type FullCheckoutSummary = {
  orderRef: string;
  address: { name: string; phone: string; address: string; city: string; postalCode: string };
  deliveryLabel: string;
  giftWrap: boolean;
  paymentLabel: string;
  subtotal: number;
  deliveryFee: number;
  giftWrapFee: number;
  total: number;
};

export function buildFullCheckoutMessage(items: CartItem[], summary: FullCheckoutSummary) {
  const lines = [
    `Halo Calder Jewels, pesanan #${summary.orderRef} saya sudah "dibayar" lewat simulasi checkout di situs:`,
    "",
    ...items.map(
      (item, i) =>
        `${i + 1}. ${item.name} (${item.material}, Ukuran ${item.size}${item.engraving ? `, Grafir "${item.engraving}"` : ""}) x${item.quantity} — ${formatIDR(
          item.price * item.quantity
        )}`
    ),
    "",
    `Subtotal: ${formatIDR(summary.subtotal)}`,
    `Ongkir (${summary.deliveryLabel}): ${formatIDR(summary.deliveryFee)}`,
    ...(summary.giftWrap ? [`Gift wrap: ${formatIDR(summary.giftWrapFee)}`] : []),
    `Total: ${formatIDR(summary.total)}`,
    `Metode pembayaran: ${summary.paymentLabel}`,
    "",
    `Nama: ${summary.address.name}`,
    `No. HP: ${summary.address.phone}`,
    `Alamat: ${summary.address.address}, ${summary.address.city} ${summary.address.postalCode}`,
    "",
    "Mohon dikonfirmasi dan diproses ya. Terima kasih!",
  ];
  return lines.join("\n");
}

export function buildFullCheckoutLink(items: CartItem[], summary: FullCheckoutSummary) {
  const message = buildFullCheckoutMessage(items, summary);
  return `https://wa.me/${ADMIN_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
