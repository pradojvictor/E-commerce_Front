import { styled } from "styled-components";
import Center from "./Center";
import ProductBox from "./ProductBox";
import Link from "next/link";

const Section = styled.section`
  padding: 3.5rem 0;
  background: #f5f5f7;
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.75rem;
  margin: 0;
  color: #111;
  font-weight: 700;
`;

const ViewAll = styled(Link)`
  color: rgba(85, 66, 246, 0.9);
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 600;
  padding: 0.5rem 1.25rem;
  border-radius: 2rem;
  background: rgba(85, 66, 246, 0.08);
  transition: all 0.2s;
  &:hover {
    background: rgba(85, 66, 246, 0.15);
    color: #5542f6;
  }
`;

const StyledProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export default function NewProducts({ products, onProductClick }) {
  return (
    <Section>
      <Center>
        <SectionHeader>
          <SectionTitle>Novidades</SectionTitle>
          <ViewAll href="/products">Ver todos &rarr;</ViewAll>
        </SectionHeader>
        <StyledProductsGrid>
          {products?.map(product => (
            <ProductBox key={product._id} {...product} onProductClick={onProductClick} />
          ))}
        </StyledProductsGrid>
      </Center>
    </Section>
  );
}
