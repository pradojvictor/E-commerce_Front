import { styled, keyframes, css } from "styled-components";
import { useState } from "react";

const slideUp = keyframes`
  from { transform: translate(-50%, 100%); opacity: 0; }
  to { transform: translate(-50%, 0); opacity: 1; }
`;

const FloatingBar = styled.div`
  position: fixed;
  bottom: 1.5rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 900;
  background: rgba(20, 20, 20, 0.92);
  backdrop-filter: blur(20px);
  border-radius: 1.25rem;
  padding: 1rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);
  animation: ${slideUp} 0.4s ease forwards;
  max-width: 95vw;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  ${props => props.$collapsed && css`
    left: auto;
    right: 1rem;
    bottom: 1.5rem;
    transform: translateX(0);
    border-radius: 1rem;
    padding: 0.75rem 1.25rem;
    max-width: none;
    width: auto;
    height: auto;
    background: rgba(20, 20, 20, 0.75);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
    gap: 0.5rem;
    overflow: hidden;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
  `}
`;

const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.875rem;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  ${props => props.$collapsed && css`
    opacity: 0;
    max-height: 0;
    max-width: 0;
    overflow: hidden;
    gap: 0;
    pointer-events: none;
    position: absolute;
    transform: translateX(100%);
  `}
`;

const TopRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const Thumb = styled.div`
  width: 5.5rem;
  height: 5.5rem;
  border-radius: 0.75rem;
  background: #f0f0f0;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: transform 0.2s, box-shadow 0.2s;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  &:hover {
    transform: scale(1.05);
    box-shadow: 0 2px 12px rgba(0,0,0,0.3);
  }
`;

const FavButton = styled.button`
  width: 5.5rem;
  height: 5.5rem;
  border-radius: 0.75rem;
  background: rgba(80, 80, 80, 0.6);
  border: 1.5px solid rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: all 0.3s;
  svg {
    width: 1.75rem;
    height: 1.75rem;
    color: rgba(255, 255, 255, 0.7);
    transition: all 0.2s;
  }
  &:hover {
    background: rgba(100, 100, 100, 0.6);
    svg { color: #ff4b6e; }
  }
  ${props => props.$liked && css`
    svg { color: #ff4b6e; fill: #ff4b6e; }
  `}
`;

const BottomRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.625rem;
`;

const ActionButton = styled.button`
  flex: 1;
  padding: 0.875rem 1.5rem;
  border-radius: 2rem;
  border: none;
  background: rgba(80, 80, 80, 0.6);
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.95rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
  &:hover {
    background: rgba(100, 100, 100, 0.7);
    color: #fff;
  }
`;

const ToggleBtn = styled.button`
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  background: ${props => props.$collapsed ? 'transparent' : 'rgba(80, 80, 80, 0.6)'};
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: all 0.3s;
  ${props => props.$collapsed && css`
    position: relative;
    width: auto;
    height: auto;
    padding: 0;
  `}
  svg {
    width: ${props => props.$collapsed ? '1.1rem' : '1.25rem'};
    height: ${props => props.$collapsed ? '1.1rem' : '1.25rem'};
    color: rgba(255, 255, 255, 0.7);
    transition: all 0.3s;
  }
  &:hover {
    background: ${props => props.$collapsed ? 'rgba(80, 80, 80, 0.3)' : 'rgba(120, 120, 120, 0.6)'};
    svg { color: #fff; }
  }
`;

const setups = [
  {
    name: "Setup Apple Pro",
    products: [
      { title: "MacBook Pro" },
      { title: "AirPods Pro" },
      { title: "Apple Watch" },
      { title: "iPad Air" },
      { title: "MagSafe" },
    ],
  },
  {
    name: "Setup Samsung",
    products: [
      { title: "Galaxy S24 Ultra" },
      { title: "Galaxy Tab S9" },
      { title: "Galaxy Watch 6" },
      { title: "JBL Tune" },
      { title: "AirTag" },
    ],
  },
];

export default function DiscoverSetup({ allProducts, onProductClick }) {
  const [collapsed, setCollapsed] = useState(false);
  const [liked, setLiked] = useState(false);
  const [setupIndex, setSetupIndex] = useState(0);

  if (!allProducts?.length) return null;

  const setup = setups[setupIndex];
  const matchedProducts = setup.products.map(sp => {
    const found = allProducts.find(p =>
      p.title.toLowerCase().includes(sp.title.toLowerCase().split(" ")[0].toLowerCase())
    );
    return found || null;
  }).filter(Boolean);

  const displayProducts = matchedProducts.slice(0, 5);

  return (
    <FloatingBar $collapsed={collapsed}>
      <ToggleBtn $collapsed={collapsed} onClick={() => setCollapsed(prev => !prev)}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
          {collapsed ? (
            <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
          ) : (
            <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z" clipRule="evenodd" />
          )}
        </svg>
      </ToggleBtn>
      {collapsed && (
        <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.8rem', fontWeight: 500, whiteSpace: 'nowrap' }}>
          Sugestões para você
        </span>
      )}
      <ContentWrapper $collapsed={collapsed}>
        <TopRow>
          {displayProducts.map((product, i) => (
            <Thumb key={i} onClick={() => onProductClick?.(product)}>
              {product.images?.[0] ? (
                <img src={product.images[0]} alt={product.title} />
              ) : (
                <div style={{ fontSize: '0.6rem', color: '#888', textAlign: 'center', padding: '0.25rem' }}>
                  {product.title}
                </div>
              )}
            </Thumb>
          ))}
          <FavButton $liked={liked} onClick={() => setLiked(!liked)}>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          </FavButton>
        </TopRow>
        <BottomRow>
          <ActionButton onClick={() => {
            if (displayProducts[0]) onProductClick?.(displayProducts[0]);
          }}>
            Sugestões para você
          </ActionButton>
          <ActionButton onClick={() => setSetupIndex((prev) => (prev + 1) % setups.length)}>
            Outras sugestões
          </ActionButton>
        </BottomRow>
      </ContentWrapper>
    </FloatingBar>
  );
}
