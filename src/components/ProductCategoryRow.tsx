import styles from './ProductCategoryRow.module.css';

interface ProductCategoryRowProps {
  category: string;
}

export function ProductCategoryRow({ category }: ProductCategoryRowProps) {
  return (
    <tr className={styles.row}>
      <th colSpan={2}>{category}</th>
    </tr>
  );
}
