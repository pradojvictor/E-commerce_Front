import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "../components/Header";
import Center from "../components/Center";
import Footer from "../components/Footer";
import ProductBox from "../components/ProductBox";
import ProductModal from "../components/ProductModal";
import styles from "./categories.module.css";

export default function Categories() {
  const [searchParams] = useSearchParams();
  const [data, setData] = useState(null);
  const [modalProduct, setModalProduct] = useState(null);
  const [activeCategory, setActiveCategory] = useState(searchParams.get("cat") || null);

  useEffect(() => {
    fetch("/api/categories-page").then(r => r.json()).then(setData);
  }, []);

  if (!data) return <div style={{ background: '#FAF8F5', minHeight: '100vh' }}><Header /></div>;

  const { categories, productsByCategory } = data;

  const displayProducts = activeCategory
    ? productsByCategory[activeCategory] || []
    : Object.values(productsByCategory).flat();

  return (
    <>
      <Header />
      <Center>
        <h1 className={styles.title}>Categorias</h1>
        <div className={styles.categoriesNav}>
          <button className={`${styles.pill} ${!activeCategory ? styles.pillActive : ''}`} onClick={() => setActiveCategory(null)}>
            Todas
          </button>
          {categories.map(cat => (
            <button
              key={cat._id}
              className={`${styles.pill} ${activeCategory === cat._id ? styles.pillActive : ''}`}
              onClick={() => setActiveCategory(cat._id)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {displayProducts.length > 0 ? (
          <div className={styles.productsGrid}>
            {displayProducts.map(product => (
              <ProductBox key={product._id} {...product} onProductClick={setModalProduct} />
            ))}
          </div>
        ) : (
          <div className={styles.emptyState}>Nenhum produto nesta categoria.</div>
        )}
      </Center>
      <Footer />
      {modalProduct && (
        <ProductModal product={modalProduct} onClose={() => setModalProduct(null)} />
      )}
    </>
  );
}
