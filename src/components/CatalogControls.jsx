import { Button, MenuItem, TextField } from '@mui/material';
import { categories } from '../data/categories';

export default function CatalogControls({ searchQuery, selectedCategory, sortType, onSearch, onCategory, onSort }) {
  return <div className="controls">
    <TextField id="catalog-search" label="Поиск" type="search" value={searchQuery} onChange={(event) => onSearch(event.target.value)} />
    <TextField id="catalog-category" select label="Категория" value={selectedCategory} onChange={(event) => onCategory(event.target.value)}>
      <MenuItem value="all">Все категории</MenuItem>
      {Object.entries(categories).map(([key, label]) => <MenuItem key={key} value={key}>{label}</MenuItem>)}
    </TextField>
    <TextField id="catalog-sort" select label="Сортировка" value={sortType} onChange={(event) => onSort(event.target.value)}>
      <MenuItem value="default">По умолчанию</MenuItem><MenuItem value="price-asc">Сначала дешевле</MenuItem>
      <MenuItem value="price-desc">Сначала дороже</MenuItem><MenuItem value="title">По названию</MenuItem>
    </TextField>
    <Button onClick={() => { onSearch(''); onCategory('all'); onSort('default'); }}>Сбросить</Button>
  </div>;
}
