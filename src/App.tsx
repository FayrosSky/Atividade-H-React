import styles from './App.module.css';
import { FilterableProductTable } from './components/FilterableProductTable';
import { PRODUCTS } from './data/products';

export default function App() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Produtos</h1>
      <p className={styles.subtitle}>
        Exemplo “Thinking in React” com Vite, TypeScript e CSS Modules.
      </p>
      <FilterableProductTable products={PRODUCTS} />
    </main>
  );
}
