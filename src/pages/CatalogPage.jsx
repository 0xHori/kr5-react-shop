import { useState } from 'react';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import { useProductRequest } from '../hooks/useProductRequest';
import LoadFeedback from '../components/LoadFeedback';
import { selectProducts } from '../utils/productUtils';

export default function CatalogPage({ onAdd }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortType, setSortType] = useState('default');
  const request = useProductRequest();
  const { data: products = [], isLoading, error } = request;
  const visibleProducts = selectProducts(products, searchQuery, selectedCategory, sortType);

  return <>
    <h1>Каталог пластинок</h1>
    <CatalogControls searchQuery={searchQuery} selectedCategory={selectedCategory} sortType={sortType}
      onSearch={setSearchQuery} onCategory={setSelectedCategory} onSort={setSortType} />
    {isLoading || error ? <LoadFeedback {...request} /> : <>
      <p role="status">Найдено: {visibleProducts.length}</p>
      <ProductList products={visibleProducts} onAdd={onAdd} />
    </>}
  </>;
}
