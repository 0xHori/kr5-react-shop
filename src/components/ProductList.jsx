import ProductCard from './ProductCard';

export default function ProductList({ products, onAdd }) {
  if (!products.length) return <p role="status">Товары не найдены.</p>;
  return <div className="cards">{products.map((product) =>
    <ProductCard key={product.id} product={product} onAdd={onAdd} />)}</div>;
}
