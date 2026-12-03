import { useParams } from 'react-router-dom';
import ProductDetail from '../components/ProductDetail';
import { products } from '../data/products';

export default function ProductPage({ onAdd }) {
  const { productId } = useParams();
  return <ProductDetail product={products.find(({ id }) => String(id) === productId)} onAdd={onAdd} />;
}
