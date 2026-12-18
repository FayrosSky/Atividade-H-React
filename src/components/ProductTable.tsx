import type { ReactNode } from 'react';
import type { Product } from '../types/product';
import styles from './ProductTable.module.css';
import { ProductCategoryRow } from './ProductCategoryRow';
import { ProductRow } from './ProductRow';

interface ProductTableProps {
  products: Product[];
  filterText: string;
  inStockOnly: boolean;
}

export function ProductTable({
  products,
  filterText,
  inStockOnly,
}: ProductTableProps) {
  const rows: ReactNode[] = [];
  let lastCategory: string | null = null;

  products.forEach((product) => {
    if (!product.name.toLowerCase().includes(filterText.toLowerCase())) {
      return;
    }
    if (inStockOnly && !product.stocked) {
      return;
    }
    if (product.category !== lastCategory) {
      rows.push(
        <ProductCategoryRow category={product.category} key={product.category} />,
      );
    }
    rows.push(<ProductRow product={product} key={product.name} />);
    lastCategory = product.category;
  });

  return (
    <table className={styles.table}>
      <thead className={styles.head}>
        <tr>
          <th>Name</th>
          <th>Price</th>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </table>
  );
}
