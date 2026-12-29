import { styled, keyframes } from "styled-components";

const scroll = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

const MarqueeWrapper = styled.div`
  background: #F0ECE3;
  padding: 1.75rem 0;
  overflow: hidden;
  border-top: 1px solid rgba(184, 138, 59, 0.1);
  border-bottom: 1px solid rgba(184, 138, 59, 0.1);
`;

const MarqueeTrack = styled.div`
  display: flex;
  animation: ${scroll} 25s linear infinite;
  width: fit-content;
  &:hover {
    animation-play-state: paused;
  }
`;

const BrandItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem 2rem;
  margin: 0 0.5rem;
  font-size: 0.95rem;
  font-weight: 600;
  color: #66615A;
  white-space: nowrap;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  user-select: none;
  transition: all 0.2s;
  background: #FAF8F5;
  border-radius: 2rem;
  border: 1px solid rgba(184, 138, 59, 0.12);
  &:hover {
    color: #B88A3B;
    background: #F0ECE3;
    border-color: rgba(184, 138, 59, 0.3);
  }
`;

const brands = [
  "Apple", "Samsung", "Sony", "Dell", "Xiaomi", "JBL",
  "Bose", "LG", "Lenovo", "Microsoft", "Google", "Asus",
];

export default function BrandsMarquee() {
  const doubled = [...brands, ...brands];
  return (
    <MarqueeWrapper>
      <MarqueeTrack>
        {doubled.map((brand, i) => (
          <BrandItem key={i}>{brand}</BrandItem>
        ))}
      </MarqueeTrack>
    </MarqueeWrapper>
  );
}
