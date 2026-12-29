import { styled, keyframes } from "styled-components";
import { useContext, useState } from "react";
import { CartContext } from "./CartContext";
import Button from "./Button";

const slideIn = keyframes`
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  animation: ${fadeIn} 0.2s ease;
`;

const ModalContainer = styled.div`
  position: fixed;
  top: 0;
  right: 0;
  width: 80%;
  max-width: 900px;
  height: 100vh;
  background: #fff;
  z-index: 1001;
  overflow-y: auto;
  animation: ${slideIn} 0.3s ease;
  box-shadow: -4px 0 20px rgba(0, 0, 0, 0.15);
`;

const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: #f1f1f1;
  border: none;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  font-size: 1.2rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  &:hover {
    background: #ddd;
  }
`;

const ImageSection = styled.div`
  padding: 2rem;
  background: #F0ECE3;
`;

const MainImage = styled.div`
  width: 100%;
  height: 350px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #FAF8F5;
  border-radius: 12px;
  margin-bottom: 1rem;
  img {
    max-width: 90%;
    max-height: 320px;
    object-fit: contain;
  }
`;

const ThumbnailRow = styled.div`
  display: flex;
  gap: 0.75rem;
  justify-content: center;
`;

const Thumbnail = styled.div`
  width: 70px;
  height: 70px;
  border-radius: 8px;
  border: 2px solid ${props => props.$active ? '#B88A3B' : '#e0e0e0'};
  background: #FAF8F5;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.2s;
  img {
    max-width: 55px;
    max-height: 55px;
    object-fit: contain;
  }
  &:hover {
    border-color: #B88A3B;
  }
`;

const InfoSection = styled.div`
  padding: 2rem;
`;

const ProductTitle = styled.h1`
  font-size: 1.75rem;
  margin: 0 0 0.5rem 0;
  color: #1E1E1E;
`;

const PriceTag = styled.div`
  font-size: 2rem;
  font-weight: bold;
  color: #B88A3B;
  margin-bottom: 0.5rem;
`;

const Installment = styled.div`
  color: #66615A;
  font-size: 0.9rem;
  margin-bottom: 1.5rem;
`;

const Description = styled.p`
  color: #66615A;
  font-size: 0.95rem;
  line-height: 1.6;
  margin-bottom: 1.5rem;
`;

const SpecsTitle = styled.h3`
  font-size: 1rem;
  color: #1E1E1E;
  margin-bottom: 0.75rem;
  border-bottom: 1px solid #eee;
  padding-bottom: 0.5rem;
`;

const SpecsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
`;

const SpecItem = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0.75rem;
  background: ${props => props.$odd ? '#F0ECE3' : '#FAF8F5'};
  border-radius: 6px;
  font-size: 0.85rem;
`;

const SpecLabel = styled.span`
  color: #66615A;
`;

const SpecValue = styled.span`
  color: #1E1E1E;
  font-weight: 500;
`;

const ButtonRow = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1.5rem;
`;

const AddToCartBtn = styled.button`
  flex: 1;
  padding: 1rem;
  background: #141414;
  color: #FAF8F5;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: background 0.2s;
  &:hover {
    background: #9C722B;
  }
`;

const BuyNowBtn = styled.button`
  flex: 1;
  padding: 1rem;
  background: #B88A3B;
  color: #FAF8F5;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
  &:hover {
    background: #9C722B;
  }
`;

const Badge = styled.span`
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background: #e8f5e9;
  color: #2e7d32;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
  margin-bottom: 1rem;
`;

const ColorSelectorWrapper = styled.div`
  margin-bottom: 1.5rem;
`;

const ColorLabel = styled.div`
  font-size: 0.9rem;
  color: #555;
  margin-bottom: 0.5rem;
  span {
    font-weight: 600;
    color: #222;
  }
`;

const ColorOptions = styled.div`
  display: flex;
  gap: 0.625rem;
  flex-wrap: wrap;
`;

const ColorSwatch = styled.button`
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 50%;
  border: 2.5px solid ${props => props.$selected ? '#B88A3B' : 'transparent'};
  outline: ${props => props.$selected ? '2px solid #B88A3B' : 'none'};
  outline-offset: 2px;
  background: ${props => props.$color};
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
  &:hover {
    transform: scale(1.1);
  }
  ${props => props.$selected && `
    &::after {
      content: '✓';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      color: ${['#fff', '#f5f5f5', '#e0e0e0', '#c0c0c0', '#ffd700'].includes(props.$color) ? '#333' : '#fff'};
      font-size: 0.75rem;
      font-weight: bold;
    }
  `}
`;

const DeliveryInfo = styled.div`
  margin-top: 1.5rem;
  padding: 1rem;
  background: #F0ECE3;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`;

const DeliveryItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.85rem;
  color: #66615A;
  svg {
    width: 1.25rem;
    height: 1.25rem;
    color: #B88A3B;
    flex-shrink: 0;
  }
`;

export default function ProductModal({ product, onClose }) {
  const { addProduct } = useContext(CartContext);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);

  if (!product) return null;

  const productColors = {
    default: [
      { name: 'Preto', color: '#1a1a1a' },
      { name: 'Branco', color: '#f5f5f5' },
      { name: 'Prata', color: '#c0c0c0' },
    ],
    smartphone: [
      { name: 'Preto', color: '#1a1a1a' },
      { name: 'Branco', color: '#f5f5f5' },
      { name: 'Azul', color: '#2563eb' },
      { name: 'Roxo', color: '#7c3aed' },
    ],
    notebook: [
      { name: 'Cinza Espacial', color: '#4a4a4a' },
      { name: 'Prateado', color: '#c0c0c0' },
    ],
    fone: [
      { name: 'Preto', color: '#1a1a1a' },
      { name: 'Branco', color: '#f5f5f5' },
      { name: 'Azul', color: '#1d4ed8' },
    ],
  };

  const title = product.title?.toLowerCase() || '';
  let colors = productColors.default;
  if (title.includes('iphone') || title.includes('galaxy') || title.includes('pixel') || title.includes('motorola')) {
    colors = productColors.smartphone;
  } else if (title.includes('macbook') || title.includes('dell') || title.includes('lenovo')) {
    colors = productColors.notebook;
  } else if (title.includes('airpods') || title.includes('wh-') || title.includes('jbl') || title.includes('fone')) {
    colors = productColors.fone;
  }

  const installment = Math.ceil(product.price / 12);

  return (
    <>
      <Overlay onClick={onClose} />
      <ModalContainer>
        <CloseButton onClick={onClose}>&#x2715;</CloseButton>

        <ImageSection>
          <MainImage>
            {product.images?.[selectedImage] ? (
              <img src={product.images[selectedImage]} alt={product.title} />
            ) : (
              <img src="https://via.placeholder.com/400x300?text=Sem+Foto" alt={product.title} />
            )}
          </MainImage>
          {product.images?.length > 1 && (
            <ThumbnailRow>
              {product.images.map((img, i) => (
                <Thumbnail key={i} $active={i === selectedImage} onClick={() => setSelectedImage(i)}>
                  <img src={img} alt={`${product.title} ${i + 1}`} />
                </Thumbnail>
              ))}
            </ThumbnailRow>
          )}
        </ImageSection>

        <InfoSection>
          <Badge>Em estoque</Badge>
          <ProductTitle>{product.title}</ProductTitle>
          <PriceTag>R$ {product.price.toLocaleString("pt-BR")}</PriceTag>
          <Installment>
            em até <strong>12x</strong> de <strong>R$ {installment.toLocaleString("pt-BR")}</strong> sem juros
          </Installment>

          <ColorSelectorWrapper>
            <ColorLabel>Cor: <span>{colors[selectedColor]?.name}</span></ColorLabel>
            <ColorOptions>
              {colors.map((c, i) => (
                <ColorSwatch
                  key={i}
                  $color={c.color}
                  $selected={i === selectedColor}
                  onClick={() => setSelectedColor(i)}
                  title={c.name}
                />
              ))}
            </ColorOptions>
          </ColorSelectorWrapper>

          <Description>{product.description}</Description>

          {product.properties && Object.keys(product.properties).length > 0 && (
            <>
              <SpecsTitle>Especificações</SpecsTitle>
              <SpecsGrid>
                {Object.entries(product.properties).map(([key, value], i) => (
                  <SpecItem key={key} $odd={i % 2 === 0}>
                    <SpecLabel>{key}</SpecLabel>
                    <SpecValue>{value}</SpecValue>
                  </SpecItem>
                ))}
              </SpecsGrid>
            </>
          )}

          <ButtonRow>
            <AddToCartBtn onClick={() => addProduct(product._id)}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" style={{width:'1.25rem',height:'1.25rem'}}>
                <path d="M2.25 2.25a.75.75 0 000 1.5h1.386c.17 0 .318.114.362.278l2.558 9.592a3.752 3.752 0 00-2.806 3.63c0 .414.336.75.75.75h15.75a.75.75 0 000-1.5H5.378A2.25 2.25 0 017.5 15h11.218a.75.75 0 00.674-.421 60.358 60.358 0 002.96-7.228.75.75 0 00-.525-.965A60.864 60.864 0 005.68 4.509l-.232-.867A1.875 1.875 0 003.636 2.25H2.25zM3.75 20.25a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zM16.5 20.25a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z" />
              </svg>
              Adicionar ao Carrinho
            </AddToCartBtn>
            <BuyNowBtn>Comprar Agora</BuyNowBtn>
          </ButtonRow>

          <DeliveryInfo>
            <DeliveryItem>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
              </svg>
              Frete grátis para todo o Brasil
            </DeliveryItem>
            <DeliveryItem>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
              Garantia de 12 meses
            </DeliveryItem>
            <DeliveryItem>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182M2.985 19.644l3.181-3.183" />
              </svg>
              Troca grátis em até 30 dias
            </DeliveryItem>
          </DeliveryInfo>
        </InfoSection>
      </ModalContainer>
    </>
  );
}
