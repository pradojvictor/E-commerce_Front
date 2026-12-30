import { useState, useEffect } from "react";
import Featured from "../components/Featured";
import Header from "../components/Header";
import NewProducts from "../components/NewProducts";
import BrandsMarquee from "../components/BrandsMarquee";
import CategorySection from "../components/CategorySection";
import ProductModal from "../components/ProductModal";
import DiscoverSetup from "../components/DiscoverSetup";
import Footer from "../components/Footer";

export default function Home() {
  const [data, setData] = useState(null);
  const [modalProduct, setModalProduct] = useState(null);

  useEffect(() => {
    fetch("/api/home").then(r => r.json()).then(setData);
  }, []);

  if (!data) return <div style={{ background: '#FAF8F5', minHeight: '100vh' }}><Header /></div>;

  const { featuredProduct, newProducts, categories, productsByCategory, allProducts } = data;

  return (
    <div>
      <Header />
      {featuredProduct && <Featured product={featuredProduct} />}
      <NewProducts products={newProducts} onProductClick={setModalProduct} />
      <BrandsMarquee />
      <CategorySection categories={categories} productsByCategory={productsByCategory} />
      <div style={{ paddingBottom: '6rem' }} />
      <Footer />
      <DiscoverSetup allProducts={allProducts} onProductClick={setModalProduct} />
      {modalProduct && (
        <ProductModal product={modalProduct} onClose={() => setModalProduct(null)} />
      )}
    </div>
  );
}
