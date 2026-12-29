import { styled, css } from "styled-components";
import { useContext } from "react";
import { CartContext } from "./CartContext";
import { FavoritesContext } from "./FavoritesContext";

const ProductWrapper = styled.div`
  cursor: pointer;
  transition: transform 0.3s ease;
  position: relative;
  &:hover {
    transform: translateY(-4px);
  }
`;

const WhiteBox = styled.div`
  background: rgba(245, 245, 245, 0.9);
  backdrop-filter: blur(10px);
  height: 12rem;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 1rem;
  position: relative;
  border: 1px solid rgba(0, 0, 0, 0.06);
  transition: box-shadow 0.3s, background 0.3s;
  overflow: hidden;
  img {
    max-width: 85%;
    max-height: 10rem;
    object-fit: contain;
    transition: transform 0.3s;
    filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1));
  }
  &:hover {
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
    background: rgba(255, 255, 255, 1);
    img {
      transform: scale(1.05);
    }
  }
`;

const FavBtn = styled.button`
  position: absolute;
  top: 0.625rem;
  right: 0.625rem;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 2;
  transition: all 0.2s;
  svg {
    width: 1rem;
    height: 1rem;
    color: #ccc;
    transition: all 0.2s;
  }
  &:hover {
    transform: scale(1.15);
    svg { color: #ff4b6e; }
  }
  ${props => props.$active && css`
    svg {
      color: #ff4b6e;
      fill: #ff4b6e;
    }
  `}
`;

const Title = styled.div`
  font-weight: 500;
  font-size: 0.875rem;
  margin: 0;
  color: #222;
  text-decoration: none;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.4;
`;

const ProductInfoBox = styled.div`
  margin-top: 0.625rem;
`;

const PriceRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 0.375rem;
`;

const Price = styled.div`
  font-size: 1.1rem;
  font-weight: 700;
  color: #111;
`;

const Installment = styled.div`
  font-size: 0.7rem;
  color: #888;
`;

const CartBtn = styled.button`
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.75rem;
  border: none;
  background: rgba(85, 66, 246, 0.1);
  color: #5542f6;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
  flex-shrink: 0;
  svg {
    width: 1.1rem;
    height: 1.1rem;
  }
  &:hover {
    background: #5542f6;
    color: #fff;
  }
`;

export default function ProductBox({ _id, title, description, price, images, properties, category, onProductClick }) {
  const { addProduct } = useContext(CartContext);
  const { toggleFavorite, isFavorite } = useContext(FavoritesContext);
  const installment = Math.ceil(price / 12);
  const fav = isFavorite(_id);

  function handleClick() {
    if (onProductClick) {
      onProductClick({ _id, title, description, price, images, properties, category });
    }
  }

  return (
    <ProductWrapper>
      <WhiteBox onClick={handleClick}>
        <FavBtn $active={fav} onClick={(e) => { e.stopPropagation(); toggleFavorite(_id); }}>
          <svg xmlns="http://www.w3.org/2000/svg" fill={fav ? "currentColor" : "none"} viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
        </FavBtn>
        {images?.[0] ? (
          <img src={images[0]} alt={title} />
        ) : (
          <img src="https://via.placeholder.com/150x100?text=Sem+Foto" alt={title} />
        )}
      </WhiteBox>
      <ProductInfoBox>
        <Title onClick={handleClick}>{title}</Title>
        <PriceRow>
          <div>
            <Price>R$ {price.toLocaleString("pt-BR")}</Price>
            <Installment>12x R$ {installment.toLocaleString("pt-BR")}</Installment>
          </div>
          <CartBtn onClick={(e) => { e.stopPropagation(); addProduct(_id); }}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2.25 2.25a.75.75 0 000 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 00-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 000-1.5H5.378A2.25 2.25 0 017.5 15h11.218a.75.75 0 00.674-.421 60.358 60.358 0 002.96-7.228.75.75 0 00-.525-.965A60.864 60.864 0 005.68 4.509l-.232-.867A1.875 1.875 0 003.636 2.25H2.25zM3.75 20.25a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zM16.5 20.25a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z" />
            </svg>
          </CartBtn>
        </PriceRow>
      </ProductInfoBox>
    </ProductWrapper>
  );
}
