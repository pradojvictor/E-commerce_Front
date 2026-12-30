import { useState } from "react";
import Header from "@/components/Header";
import Center from "@/components/Center";
import Footer from "@/components/Footer";
import ProductBox from "@/components/ProductBox";
import ProductModal from "@/components/ProductModal";
import { mongooseConnect } from "@/lib/mongoose";
import { Product } from "@/models/Products";
import { Category } from "@/models/Category";
import { useRouter } from "next/router";
import styles from "./categories.module.css";

export default function CategoriesPage({ categories, productsByCategory }) {
  const router = useRouter();
  const [modalProduct, setModalProduct] = useState(null);
  const [activeCategory, setActiveCategory] = useState(router.query.cat || null);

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

export async function getServerSideProps() {
  await mongooseConnect();
  const categories = await Category.find({});
  const products = await Product.find({});

  const productsByCategory = {};
  for (const cat of categories) {
    productsByCategory[cat._id.toString()] = products
      .filter(p => p.category?.toString() === cat._id.toString())
      .map(p => JSON.parse(JSON.stringify(p)));
  }

  return {
    props: {
      categories: JSON.parse(JSON.stringify(categories)),
      productsByCategory,
    },
  };
}
