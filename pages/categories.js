import { useState } from "react";
import Header from "@/components/Header";
import Center from "@/components/Center";
import Footer from "@/components/Footer";
import ProductBox from "@/components/ProductBox";
import ProductModal from "@/components/ProductModal";
import { mongooseConnect } from "@/lib/mongoose";
import { Product } from "@/models/Products";
import { Category } from "@/models/Category";
import { styled } from "styled-components";
import { useRouter } from "next/router";

const Title = styled.h1`
  font-size: 1.75rem;
  margin: 2rem 0;
`;

const CategoriesNav = styled.div`
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-bottom: 2rem;
`;

const CategoryPill = styled.button`
  padding: 0.5rem 1.25rem;
  border-radius: 25px;
  border: 1px solid ${props => props.$active ? '#5542f6' : '#ddd'};
  background: ${props => props.$active ? '#5542f6' : '#fff'};
  color: ${props => props.$active ? '#fff' : '#555'};
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.2s;
  &:hover {
    border-color: #5542f6;
    color: ${props => props.$active ? '#fff' : '#5542f6'};
  }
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

const EmptyState = styled.div`
  text-align: center;
  padding: 3rem;
  color: #aaa;
  font-size: 1.1rem;
`;

export default function CategoriesPage({ categories, productsByCategory }) {
  const router = useRouter();
  const [modalProduct, setModalProduct] = useState(null);
  const [activeCategory, setActiveCategory] = useState(router.query.cat || null);

  const displayProducts = activeCategory
    ? productsByCategory[activeCategory] || []
    : Object.values(productsByCategory).flat();

  const activeName = activeCategory
    ? categories.find(c => c._id === activeCategory)?.name
    : "Todas";

  return (
    <>
      <Header />
      <Center>
        <Title>Categorias</Title>
        <CategoriesNav>
          <CategoryPill $active={!activeCategory} onClick={() => setActiveCategory(null)}>
            Todas
          </CategoryPill>
          {categories.map(cat => (
            <CategoryPill
              key={cat._id}
              $active={activeCategory === cat._id}
              onClick={() => setActiveCategory(cat._id)}
            >
              {cat.name}
            </CategoryPill>
          ))}
        </CategoriesNav>

        {displayProducts.length > 0 ? (
          <ProductsGrid>
            {displayProducts.map(product => (
              <ProductBox key={product._id} {...product} onProductClick={setModalProduct} />
            ))}
          </ProductsGrid>
        ) : (
          <EmptyState>Nenhum produto nesta categoria.</EmptyState>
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
