import { useEffect, useState } from 'react';

export function useStoredState(key, fallback, normalize) {
  const [value, setValue] = useState(() => {
    try {
      return normalize(JSON.parse(localStorage.getItem(key)), fallback);
    } catch {
      return fallback;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Страница работает до перезагрузки, если браузер отключил хранилище.
    }
  }, [key, value]);

  return [value, setValue];
}
