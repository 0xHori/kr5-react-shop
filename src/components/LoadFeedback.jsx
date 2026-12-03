export default function LoadFeedback({ isLoading, error, retry }) {
  if (isLoading) return <p role="status">Загрузка товаров…</p>;
  if (!error) return null;
  return <div className="stack">
    <p role="alert">{error}</p><button className="button" onClick={retry}>Повторить загрузку</button>
  </div>;
}
