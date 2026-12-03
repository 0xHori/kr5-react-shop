import { Link } from 'react-router-dom';

export default function CartPage({ addedCount }) {
  return <><h1>Корзина</h1><p>Добавлено: {addedCount}</p><Link to="/catalog">В каталог</Link></>;
}
