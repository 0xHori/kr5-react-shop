const rubles = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB' });

export const formatPrice = (price) => rubles.format(price);
export const unitPrice = ({ price, discountPercent }) =>
  Math.round(price * (100 - discountPercent)) / 100;
export const coverUrl = (image) => import.meta.env.BASE_URL + image;
