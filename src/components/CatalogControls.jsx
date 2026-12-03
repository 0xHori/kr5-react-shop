import { categories } from '../data/categories';

export default function CatalogControls({ searchQuery, selectedCategory, sortType, onSearch, onCategory, onSort }) {
  return <div className="controls">
    <label className="field">Поиск
      <input type="search" value={searchQuery} onChange={(event) => onSearch(event.target.value)} />
    </label>
    <label className="field">Категория
      <select value={selectedCategory} onChange={(event) => onCategory(event.target.value)}>
        <option value="all">Все категории</option>
        {Object.entries(categories).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
      </select>
    </label>
    <label className="field">Сортировка
      <select value={sortType} onChange={(event) => onSort(event.target.value)}>
        <option value="default">По умолчанию</option><option value="price-asc">Сначала дешевле</option>
        <option value="price-desc">Сначала дороже</option><option value="title">По названию</option>
      </select>
    </label>
  </div>;
}
