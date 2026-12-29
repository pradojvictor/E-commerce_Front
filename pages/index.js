import { useState } from "react";
import Featured from "@/components/Featured";
import Header from "@/components/Header";
import NewProducts from "@/components/NewProducts";
import BrandsMarquee from "@/components/BrandsMarquee";
import CategorySection from "@/components/CategorySection";
import ProductModal from "@/components/ProductModal";
import DiscoverSetup from "@/components/DiscoverSetup";
import Footer from "@/components/Footer";
import { mongooseConnect } from "@/lib/mongoose";
import { Product } from "@/models/Products";
import { Category } from "@/models/Category";

export default function Home({ featuredProduct, newProducts, categories, productsByCategory, allProducts }) {
  const [modalProduct, setModalProduct] = useState(null);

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

export async function getServerSideProps() {
  await mongooseConnect();

  const featuredProduct = await Product.findOne({ title: /MacBook Pro/i });
  const newProducts = await Product.find({}).sort({ _id: -1 }).limit(8);
  const categories = await Category.find({});

  const allProducts = await Product.find({});
  const productsByCategory = {};
  for (const cat of categories) {
    productsByCategory[cat._id.toString()] = allProducts
      .filter(p => p.category?.toString() === cat._id.toString())
      .map(p => JSON.parse(JSON.stringify(p)));
  }

  return {
    props: {
      featuredProduct: JSON.parse(JSON.stringify(featuredProduct)),
      newProducts: JSON.parse(JSON.stringify(newProducts)),
      categories: JSON.parse(JSON.stringify(categories)),
      productsByCategory,
      allProducts: JSON.parse(JSON.stringify(allProducts)),
    },
  };
}
