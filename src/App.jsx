import { Route, Routes } from 'react-router-dom';
import { addProduct, countCart, normalizeCart } from './utils/cart';
import Header from './components/Header';
import { useStoredState } from './hooks/useStoredState';
import CartPage from './pages/CartPage';
import CatalogPage from './pages/CatalogPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import OrderPage from './pages/OrderPage';
import ProductPage from './pages/ProductPage';

export default function App() {
  const [cart, setCart] = useStoredState('vinylshop:react:cart:v1', [], normalizeCart);
  const addedCount = countCart(cart);
  const onAdd = (product) => setCart((previous) => addProduct(previous, product));
  const onSetQuantity = (id, quantity) => setCart((previous) => quantity === 0
    ? previous.filter((row) => row.id !== id)
    : previous.map((row) => row.id === id ? { ...row, quantity } : row));
  return <><Header addedCount={addedCount} /><main className="shell">
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/catalog" element={<CatalogPage onAdd={onAdd} />} />
      <Route path="/catalog/:productId" element={<ProductPage onAdd={onAdd} />} />
      <Route path="/cart" element={<CartPage cart={cart} onSetQuantity={onSetQuantity} />} />
      <Route path="/order" element={<OrderPage cart={cart} onComplete={() => setCart([])} />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </main></>;
}
