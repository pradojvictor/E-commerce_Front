import { useState, useEffect } from "react";
import Header from "../components/Header";
import Center from "../components/Center";
import Footer from "../components/Footer";
import ProductBox from "../components/ProductBox";
import ProductModal from "../components/ProductModal";
import styles from "./products/products.module.css";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [modalProduct, setModalProduct] = useState(null);

  useEffect(() => {
    fetch("/api/products").then(r => r.json()).then(setProducts);
  }, []);

  return (
    <>
      <Header />
      <Center>
        <h1 className={styles.title}>Todos os Produtos</h1>
        <div className={styles.productsGrid}>
          {products?.map(product => (
            <ProductBox key={product._id} {...product} onProductClick={setModalProduct} />
          ))}
        </div>
      </Center>
      <Footer />
      {modalProduct && (
        <ProductModal product={modalProduct} onClose={() => setModalProduct(null)} />
      )}
    </>
  );
}
