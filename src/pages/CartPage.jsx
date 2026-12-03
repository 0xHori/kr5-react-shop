import { Button } from '@mui/material';
import { Link } from 'react-router-dom';
import { totalCart } from '../utils/cart';
import { formatPrice, unitPrice } from '../utils/productUtils';

export default function CartPage({ cart, onSetQuantity }) {
  return <>
    <h1>Корзина</h1>
    {!cart.length ? <><p>Корзина пуста.</p><Link to="/catalog">В каталог</Link></> : <>
      <div className="stack">{cart.map((row) => <article className="panel" key={row.id}>
        <h2>{row.title}</h2><p>{row.quantity} × {formatPrice(unitPrice(row))}</p>
        <div className="actions">
          <Button variant="outlined" aria-label={`Уменьшить количество: ${row.title}`} disabled={row.quantity <= 1}
            onClick={() => onSetQuantity(row.id, row.quantity - 1)}>−</Button>
          <Button variant="outlined" aria-label={`Увеличить количество: ${row.title}`} disabled={row.quantity >= 99}
            onClick={() => onSetQuantity(row.id, row.quantity + 1)}>+</Button>
          <Button onClick={() => onSetQuantity(row.id, 0)}>Удалить</Button>
        </div>
      </article>)}</div>
      <p role="status">Итого: {formatPrice(totalCart(cart))}</p>
      <Button variant="contained" component={Link} to="/order">Оформить заявку</Button>
    </>}
  </>;
}
