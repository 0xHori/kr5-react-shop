import { Button, Card, CardActions, CardContent, CardMedia, Chip, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { categories } from '../data/categories';
import { coverUrl, formatPrice, unitPrice } from '../utils/productUtils';

export default function ProductCard({ product, onAdd }) {
  return <Card variant="outlined" component="article" sx={{ display: 'flex', flexDirection: 'column' }}>
    {product.image && <CardMedia className="cover" component="img" image={coverUrl(product.image)} alt="" loading="lazy" />}
    <CardContent>
      <Stack gap={0.75} alignItems="flex-start">
        <Chip size="small" label={categories[product.category]} />
        <Typography component="h2" variant="h6">{product.title}</Typography>
        <Typography color="text.secondary">{product.artist || product.description}</Typography>
        <Typography>{product.discountPercent > 0 && <del>{formatPrice(product.price)} </del>}
          <strong>{formatPrice(unitPrice(product))}</strong></Typography>
        <Typography>{product.isAvailable ? 'В наличии' : 'Нет в наличии'}</Typography>
      </Stack>
    </CardContent>
    <CardActions sx={{ flexWrap: 'wrap', mt: 'auto' }}>
      <Button component={Link} to={`/catalog/${product.id}`}>Подробнее</Button>
      <Button variant="contained" disabled={!product.isAvailable} onClick={() => onAdd(product)}>Добавить</Button>
    </CardActions>
  </Card>;
}
