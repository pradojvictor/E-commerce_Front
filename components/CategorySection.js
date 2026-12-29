import { styled } from "styled-components";
import Center from "./Center";
import Link from "next/link";

const Section = styled.section`
  padding: 3rem 0 4rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.75rem;
  margin: 0 0 2rem 0;
  color: #222;
  font-weight: 700;
`;

const CategoriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const CategoryCard = styled(Link)`
  position: relative;
  border-radius: 1.25rem;
  overflow: hidden;
  height: 200px;
  display: flex;
  align-items: flex-end;
  text-decoration: none;
  background: ${props => props.$bg || '#333'};
  transition: transform 0.3s, box-shadow 0.3s;
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.2);
  }
`;

const CardOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.1) 60%, transparent 100%);
`;

const CardContent = styled.div`
  position: relative;
  z-index: 1;
  padding: 1.25rem;
  width: 100%;
`;

const CategoryName = styled.h3`
  color: #fff;
  margin: 0;
  font-size: 1.2rem;
  font-weight: 600;
`;

const CategoryCount = styled.span`
  display: inline-block;
  margin-top: 0.375rem;
  color: rgba(255,255,255,0.6);
  font-size: 0.8rem;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
`;

const CardImage = styled.img`
  position: absolute;
  top: 50%;
  right: 1.25rem;
  transform: translateY(-55%);
  max-height: 110px;
  max-width: 130px;
  object-fit: contain;
  opacity: 0.9;
  filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.3));
  transition: transform 0.3s;
  ${CategoryCard}:hover & {
    transform: translateY(-55%) scale(1.05);
  }
`;

const bgColors = [
  'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
  'linear-gradient(135deg, #0f3460 0%, #533483 100%)',
  'linear-gradient(135deg, #2d2d2d 0%, #434343 100%)',
  'linear-gradient(135deg, #1b1b3a 0%, #3d1a78 100%)',
  'linear-gradient(135deg, #232526 0%, #414345 100%)',
  'linear-gradient(135deg, #0c0c1d 0%, #1a1a3e 100%)',
];

export default function CategorySection({ categories, productsByCategory }) {
  return (
    <Section>
      <Center>
        <SectionTitle>Categorias</SectionTitle>
        <CategoriesGrid>
          {categories.map((cat, i) => {
            const products = productsByCategory[cat._id] || [];
            const firstImage = products[0]?.images?.[0];
            return (
              <CategoryCard key={cat._id} href={`/categories?cat=${cat._id}`} $bg={bgColors[i % bgColors.length]}>
                {firstImage && <CardImage src={firstImage} alt={cat.name} />}
                <CardOverlay />
                <CardContent>
                  <CategoryName>{cat.name}</CategoryName>
                  <CategoryCount>{products.length} produtos</CategoryCount>
                </CardContent>
              </CategoryCard>
            );
          })}
        </CategoriesGrid>
      </Center>
    </Section>
  );
}
