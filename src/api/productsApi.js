export async function requestJson(url, { signal } = {}) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Ошибка загрузки: HTTP ${response.status}.`);
  return response.json();
}

export async function getProducts(options) {
  const products = await requestJson(`${import.meta.env.BASE_URL}products.json`, options);
  if (!Array.isArray(products) || !products.every((item) =>
    item && Number.isInteger(item.id) && typeof item.title === 'string' &&
    typeof item.artist === 'string' && typeof item.category === 'string' &&
    typeof item.image === 'string' && typeof item.isAvailable === 'boolean' &&
    Number.isFinite(item.price) && Number.isFinite(item.discountPercent))) {
    throw new Error('Сервер вернул некорректный каталог.');
  }
  return products;
}

export async function getProductById(productId, options) {
  const products = await getProducts(options);
  return products.find(({ id }) => String(id) === productId) ?? null;
}
