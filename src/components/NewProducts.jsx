import Center from "./Center";
import ProductBox from "./ProductBox";
import { Link } from "react-router-dom";
import styles from "./NewProducts.module.css";

export default function NewProducts({ products, onProductClick }) {
  return (
    <section className={styles.section}>
      <Center>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Novidades</h2>
          <Link to="/products" className={styles.viewAll}>Ver todos &rarr;</Link>
        </div>
        <div className={styles.grid}>
          {products?.map(product => (
            <ProductBox key={product._id} {...product} onProductClick={onProductClick} />
          ))}
        </div>
      </Center>
    </section>
  );
}
