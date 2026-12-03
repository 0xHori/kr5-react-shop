import { Alert, Button, Skeleton } from '@mui/material';

export default function LoadFeedback({ isLoading, error, retry }) {
  if (isLoading) return <>
    <p role="status">Загрузка товаров…</p>
    <div className="cards" aria-hidden="true">
      <Skeleton variant="rounded" height={170} /><Skeleton variant="rounded" height={170} />
    </div>
  </>;
  if (!error) return null;
  return <div className="stack">
    <Alert severity="error">{error}</Alert>
    <Button variant="outlined" onClick={retry}>Повторить загрузку</Button>
  </div>;
}
