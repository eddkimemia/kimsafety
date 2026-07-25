const PHONE = '254700123456';

export function getWhatsAppLink(message?: string): string {
  const text = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${PHONE}${text}`;
}

export function getCartWhatsAppMessage(
  items: { name: string; quantity: number; price: number }[],
  total: number
): string {
  const itemLines = items
    .map((i) => `• ${i.name} x${i.quantity} — KSh ${(i.price * i.quantity).toLocaleString()}`)
    .join('\n');

  return [
    '*New Order from KimSafety*',
    '',
    itemLines,
    '',
    `*Total: KSh ${total.toLocaleString()}*`,
    '',
    'Please confirm stock availability and delivery details.',
  ].join('\n');
}

export function openWhatsApp(message?: string) {
  window.open(getWhatsAppLink(message), '_blank', 'noopener,noreferrer');
}
