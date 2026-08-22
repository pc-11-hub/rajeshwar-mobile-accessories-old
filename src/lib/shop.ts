export const SHOP = {
  name: 'Rajeshwar Mobile Accessories',
  phone: '+916355429601',
  phoneDisplay: '63554 29601',
  whatsapp: '916355429601',
  email: 'rajeshwar.mobiles@example.com',
  address: 'Shop No. 12, Main Market Road, Near Bus Stand, Your City, 411001',
  mapEmbed:
    'https://www.google.com/maps?q=Main+Market+Road&output=embed',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=Main+Market+Road',
  timings: 'Mon – Sat: 10:00 AM – 9:00 PM · Sun: 11:00 AM – 6:00 PM',
  social: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
  },
};

export function whatsappLink(message: string): string {
  const text = encodeURIComponent(message);
  return `https://wa.me/${SHOP.whatsapp}?text=${text}`;
}

export function telLink(): string {
  return `tel:${SHOP.phone}`;
}
