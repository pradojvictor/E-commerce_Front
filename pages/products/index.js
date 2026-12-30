import { useState } from "react";
import Header from "@/components/Header";
import Center from "@/components/Center";
import Footer from "@/components/Footer";
import ProductBox from "@/components/ProductBox";
import ProductModal from "@/components/ProductModal";
import { mongooseConnect } from "@/lib/mongoose";
import { Product } from "@/models/Products";
import styles from "./products.module.css";

export default function ProductsPage({ products }) {
  const [modalProduct, setModalProduct] = useState(null);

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

export async function getServerSideProps() {
  await mongooseConnect();
  const products = await Product.find({}).sort({ _id: -1 });
  return {
    props: { products: JSON.parse(JSON.stringify(products)) },
  };
}
