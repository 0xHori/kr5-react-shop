import Header from './components/Header';
import CatalogPage from './pages/CatalogPage';
import OrderPage from './pages/OrderPage';
import { useStoredState } from './hooks/useStoredState';

export default function App() {
  const [addedCount, setAddedCount] = useStoredState('vinylshop:react:count', 0,
    (value, fallback) => Number.isSafeInteger(value) && value >= 0 ? value : fallback);
  return <><Header addedCount={addedCount} /><main className="shell">
    <CatalogPage onAdd={() => setAddedCount((count) => count + 1)} />
    <section><OrderPage /></section>
  </main></>;
}
