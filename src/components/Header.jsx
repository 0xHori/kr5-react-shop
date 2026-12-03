import { NavLink } from 'react-router-dom';

export default function Header({ addedCount }) {
  return <header className="site-header"><div className="shell header-inner">
    <NavLink className="brand" to="/" aria-label="VinylShop — главная">VinylShop</NavLink>
    <nav className="navigation" aria-label="Основная навигация">
      <NavLink end to="/">Главная</NavLink><NavLink to="/catalog">Каталог</NavLink>
      <NavLink to="/cart">Корзина ({addedCount})</NavLink><NavLink to="/order">Заявка</NavLink>
    </nav>
  </div></header>;
}
