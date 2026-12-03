export default function Header({ addedCount }) {
  return <header className="site-header"><div className="shell header-inner">
    <strong className="brand">VinylShop</strong>
    {addedCount !== undefined && <span aria-live="polite">Добавлено: {addedCount}</span>}
  </div></header>;
}
