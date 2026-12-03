import { Link } from 'react-router-dom';

export default function HomePage() {
  return <section className="hero">
    <h1>Мир аналогового звука</h1>
    <p>Виниловые пластинки российских исполнителей и аксессуары для ухода за коллекцией.</p>
    <Link to="/catalog">Смотреть каталог</Link>
  </section>;
}
