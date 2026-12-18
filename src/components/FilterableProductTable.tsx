import { useState } from 'react';
import type { Product } from '../types/product';
import styles from './FilterableProductTable.module.css';
import { ProductTable } from './ProductTable';
import { SearchBar } from './SearchBar';

interface FilterableProductTableProps {
  products: Product[];
}

export function FilterableProductTable({ products }: FilterableProductTableProps) {
  // Passo 3: só estas duas coisas são state. A lista filtrada é calculada.
  // Passo 4: o state mora no ancestral comum de SearchBar e ProductTable.
  // Passo 5: os setters descem como props para o SearchBar (fluxo inverso).
  const [filterText, setFilterText] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);

  return (
    <div className={styles.container}>
      <SearchBar
        filterText={filterText}
        inStockOnly={inStockOnly}
        onFilterTextChange={setFilterText}
        onInStockOnlyChange={setInStockOnly}
      />
      <ProductTable
        products={products}
        filterText={filterText}
        inStockOnly={inStockOnly}
      />
    </div>
  );
}
