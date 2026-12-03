import { Link } from 'react-router-dom';
import { coverUrl, formatPrice, unitPrice } from '../utils/productUtils';
import { categories } from '../data/categories';

export default function ProductDetail({ product, onAdd }) {
  if (!product) return <><h1>Товар не найден</h1><Link to="/catalog">В каталог</Link></>;
  return <>
    <p><Link to="/catalog">Каталог</Link> / {categories[product.category]}</p>
    <article className="panel detail">
      {product.image && <img className="cover" src={coverUrl(product.image)} alt={`Обложка «${product.title}»`} />}
      <div>
        <h1>{product.title}</h1><p>{product.artist || product.description}</p>
        <p>Рейтинг: {product.rating} из 5</p>
        <p>{product.discountPercent > 0 && <del>{formatPrice(product.price)} </del>}
          <strong>{formatPrice(unitPrice(product))}</strong></p>
        <p>{product.isAvailable ? 'В наличии' : 'Нет в наличии'}</p>
        <button type="button" className="button" disabled={!product.isAvailable} onClick={() => onAdd(product)}>Добавить</button>
      </div>
    </article>
  </>;
}
