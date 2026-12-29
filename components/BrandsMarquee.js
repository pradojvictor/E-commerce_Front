import { styled, keyframes } from "styled-components";

const scroll = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

const MarqueeWrapper = styled.div`
  background: #fff;
  padding: 1.75rem 0;
  overflow: hidden;
  border-top: 1px solid rgba(0, 0, 0, 0.06);
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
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
  color: #888;
  white-space: nowrap;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  user-select: none;
  transition: all 0.2s;
  background: #f5f5f7;
  border-radius: 2rem;
  border: 1px solid rgba(0, 0, 0, 0.06);
  &:hover {
    color: #333;
    background: #eee;
    border-color: rgba(0, 0, 0, 0.12);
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
