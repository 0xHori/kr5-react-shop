import { useState } from 'react';
import Header from './components/Header';
import CatalogPage from './pages/CatalogPage';

export default function App() {
  const [addedCount, setAddedCount] = useState(0);
  return <><Header addedCount={addedCount} /><main className="shell">
    <CatalogPage onAdd={() => setAddedCount((count) => count + 1)} />
  </main></>;
}
