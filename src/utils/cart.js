import { unitPrice } from './productUtils';

export function normalizeCart(value, fallback) {
  if (!Array.isArray(value)) return fallback;
  const seen = new Set();
  return value.filter((row) => {
    if (!row || !Number.isInteger(row.id) || typeof row.title !== 'string' ||
      !Number.isFinite(row.price) || row.price < 0 ||
      !Number.isInteger(row.discountPercent) || row.discountPercent < 0 || row.discountPercent > 100 ||
      !Number.isInteger(row.quantity) || row.quantity < 1 || row.quantity > 99 || seen.has(row.id)) return false;
    seen.add(row.id);
    return true;
  });
}

export function addProduct(cart, product) {
  if (!product.isAvailable) return cart;
  if (cart.some(({ id }) => id === product.id)) {
    return cart.map((row) => row.id === product.id ? { ...row, quantity: Math.min(99, row.quantity + 1) } : row);
  }
  const { id, title, price, discountPercent } = product;
  return [...cart, { id, title, price, discountPercent, quantity: 1 }];
}

export const countCart = (cart) => cart.reduce((total, row) => total + row.quantity, 0);
export const totalCart = (cart) => cart.reduce((kopecks, row) =>
  kopecks + Math.round(unitPrice(row) * 100) * row.quantity, 0) / 100;
