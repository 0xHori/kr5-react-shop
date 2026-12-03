import { categories } from '../data/categories';
import { Link } from 'react-router-dom';

export default function HomePage() {
  return <><section className="hero">
    <h1>Мир аналогового звука</h1>
    <p>Виниловые пластинки российских исполнителей и аксессуары для ухода за коллекцией.</p>
    <Link to="/catalog">Смотреть каталог</Link>
  </section><section>
    <h2>Категории</h2>
    <div className="actions">{Object.entries(categories).map(([key, label]) =>
      <Link key={key} to={`/catalog?category=${key}`}>{label}</Link>)}</div>
  </section></>;
}
