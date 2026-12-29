import { useState } from "react";
import Header from "@/components/Header";
import Center from "@/components/Center";
import Footer from "@/components/Footer";
import ProductBox from "@/components/ProductBox";
import ProductModal from "@/components/ProductModal";
import { mongooseConnect } from "@/lib/mongoose";
import { Product } from "@/models/Products";
import { styled } from "styled-components";

const Title = styled.h1`
  font-size: 1.75rem;
  margin: 2rem 0;
  color: #1E1E1E;
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  padding-bottom: 3rem;
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export default function ProductsPage({ products }) {
  const [modalProduct, setModalProduct] = useState(null);

  return (
    <>
      <Header />
      <Center>
        <Title>Todos os Produtos</Title>
        <ProductsGrid>
          {products?.map(product => (
            <ProductBox key={product._id} {...product} onProductClick={setModalProduct} />
          ))}
        </ProductsGrid>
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
