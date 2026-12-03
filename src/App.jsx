import { Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import { useStoredState } from './hooks/useStoredState';
import CartPage from './pages/CartPage';
import CatalogPage from './pages/CatalogPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import OrderPage from './pages/OrderPage';
import ProductPage from './pages/ProductPage';

export default function App() {
  const [addedCount, setAddedCount] = useStoredState('vinylshop:react:count', 0,
    (value, fallback) => Number.isSafeInteger(value) && value >= 0 ? value : fallback);
  const onAdd = () => setAddedCount((count) => count + 1);
  return <><Header addedCount={addedCount} /><main className="shell">
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/catalog" element={<CatalogPage onAdd={onAdd} />} />
      <Route path="/catalog/:productId" element={<ProductPage onAdd={onAdd} />} />
      <Route path="/cart" element={<CartPage addedCount={addedCount} />} />
      <Route path="/order" element={<OrderPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </main></>;
}
