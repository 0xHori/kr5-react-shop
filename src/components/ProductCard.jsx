import { Link } from "react-router-dom";
import { categories } from '../data/categories';
import { coverUrl, formatPrice, unitPrice } from '../utils/productUtils';

export default function ProductCard({ product, onAdd }) {
  return <article className="card">
    {product.image && <img className="cover" src={coverUrl(product.image)} alt="" loading="lazy" />}
    <h2>{product.title}</h2>
    <p>{product.artist || product.description}</p>
    <p className="muted">{categories[product.category]}</p>
    <p><strong>{formatPrice(unitPrice(product))}</strong></p>
    <p>{product.isAvailable ? 'В наличии' : 'Нет в наличии'}</p>
    <Link to={`/catalog/${product.id}`}>Подробнее</Link>
    {onAdd && <button className="button" type="button" disabled={!product.isAvailable}
      onClick={() => onAdd(product)}>Добавить</button>}
  </article>;
}
