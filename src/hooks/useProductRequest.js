import { useEffect, useState } from 'react';
import { getProductById, getProducts } from '../api/productsApi';

export function useProductRequest(productId) {
  const [reloadKey, setReloadKey] = useState(0);
  const [result, setResult] = useState(null);
  const matches = result && result.productId === productId && result.reloadKey === reloadKey;

  useEffect(() => {
    const controller = new AbortController();
    const options = { signal: controller.signal };
    const request = productId === undefined ? getProducts(options) : getProductById(productId, options);
    request.then((data) => {
      if (!controller.signal.aborted) setResult({ productId, reloadKey, data, error: '' });
    }).catch((error) => {
      if (!controller.signal.aborted) {
        setResult({ productId, reloadKey, error: error.message || 'Не удалось загрузить товары.' });
      }
    });
    return () => controller.abort();
  }, [productId, reloadKey]);

  return {
    data: matches ? result.data : undefined,
    isLoading: !matches,
    error: matches ? result.error : '',
    retry: () => setReloadKey((key) => key + 1)
  };
}
