import Header from './components/Header';
import ProductList from './components/ProductList';
import { products } from './data/products';

export default function App() {
  return <><Header /><main className="shell"><h1>Каталог пластинок</h1>
    <ProductList products={products} />
  </main></>;
}
