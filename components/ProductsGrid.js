import ProductBox from "./ProductBox";
import styles from "./ProductsGrid.module.css";

export default function ProductsGrid({ products }) {
  return (
    <div className={styles.grid}>
      {products?.length > 0 &&
        products.map((product) => (
          <ProductBox key={product._id} {...product} />
        ))}
    </div>
  );
}
