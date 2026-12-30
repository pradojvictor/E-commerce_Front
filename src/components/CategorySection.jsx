import Center from "./Center";
import { Link } from "react-router-dom";
import styles from "./CategorySection.module.css";

const bgColors = [
  'linear-gradient(135deg, #141414 0%, #2a2520 100%)',
  'linear-gradient(135deg, #1E1E1E 0%, #3a3228 100%)',
  'linear-gradient(135deg, #2a2520 0%, #141414 100%)',
  'linear-gradient(135deg, #1E1E1E 0%, #2a2520 100%)',
  'linear-gradient(135deg, #141414 0%, #1E1E1E 100%)',
  'linear-gradient(135deg, #2a2520 0%, #3a3228 100%)',
];

export default function CategorySection({ categories, productsByCategory }) {
  return (
    <section className={styles.section}>
      <Center>
        <h2 className={styles.sectionTitle}>Categorias</h2>
        <div className={styles.grid}>
          {categories.map((cat, i) => {
            const products = productsByCategory[cat._id] || [];
            const firstImage = products[0]?.images?.[0];
            return (
              <Link key={cat._id} href={`/categories?cat=${cat._id}`} className={styles.card} style={{ background: bgColors[i % bgColors.length] }}>
                {firstImage && <img src={firstImage} alt={cat.name} className={styles.cardImage} />}
                <div className={styles.cardOverlay} />
                <div className={styles.cardContent}>
                  <h3 className={styles.categoryName}>{cat.name}</h3>
                  <span className={styles.categoryCount}>{products.length} produtos</span>
                </div>
              </Link>
            );
          })}
        </div>
      </Center>
    </section>
  );
}
