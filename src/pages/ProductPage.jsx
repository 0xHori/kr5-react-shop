import { useParams } from 'react-router-dom';
import ProductDetail from '../components/ProductDetail';
import LoadFeedback from '../components/LoadFeedback';
import { useProductRequest } from '../hooks/useProductRequest';

export default function ProductPage({ onAdd }) {
  const { productId } = useParams();
  const request = useProductRequest(productId);
  if (request.isLoading || request.error) {
    return <><h1>Пластинка</h1><LoadFeedback {...request} /></>;
  }
  return <ProductDetail product={request.data} onAdd={onAdd} />;
}
