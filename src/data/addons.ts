// Add-on prices: card price first, then the bank transfer (Square ACH) price, like the packages.
export type Addon = { name: string; card: string; ach: string; unit: '/guest' | '/hr' | '' };
export const ADDON: Record<string, Addon> = {
  caesar: { name: 'Gourmet Caesar salad', card: '$6.25', ach: '$6', unit: '/guest' },
  caprese: { name: 'Caprese skewers', card: '$5.25', ach: '$5', unit: '/guest' },
  cannoli: { name: 'Cannoli', card: '$7.25', ach: '$7', unit: '/guest' },
  gelato: { name: 'Gelato', card: '$8.25', ach: '$8', unit: '/guest' },
  drinks: { name: 'Soft drinks', card: '$3.25', ach: '$3', unit: '/guest' },
  bar: { name: 'Beer & wine bartending', card: '$360', ach: '$350', unit: '' },
  server: { name: 'Server help', card: '$57', ach: '$55', unit: '/hr' },
  photo: { name: 'Professional photo pack', card: '$205', ach: '$199', unit: '' },
};
export const cardP = (a: Addon) => a.card + a.unit;
export const achP = (a: Addon) => a.ach + a.unit;
// one-line HTML: card price, then the ACH price in green
export const priceHtml = (a: Addon) => `${cardP(a)}<small class="ach-p">${achP(a)} ACH</small>`;
