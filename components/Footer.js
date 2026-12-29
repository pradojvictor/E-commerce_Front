import { styled } from "styled-components";
import Center from "./Center";
import Link from "next/link";

const FooterWrapper = styled.footer`
  background: #141414;
  color: rgba(255, 255, 255, 0.7);
  padding: 3rem 0 1.5rem;
  margin-top: 3rem;
`;

const FooterGrid = styled.div`
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: 2rem;
  @media (max-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const FooterCol = styled.div``;

const FooterLogo = styled.div`
  font-size: 1.5rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 0.75rem;
`;

const FooterText = styled.p`
  font-size: 0.85rem;
  line-height: 1.6;
  margin: 0;
  color: rgba(255, 255, 255, 0.5);
`;

const FooterTitle = styled.h4`
  color: #fff;
  font-size: 0.9rem;
  font-weight: 600;
  margin: 0 0 1rem 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const FooterLink = styled(Link)`
  display: block;
  color: rgba(255, 255, 255, 0.5);
  text-decoration: none;
  font-size: 0.85rem;
  padding: 0.25rem 0;
  transition: color 0.2s;
  &:hover {
    color: #B88A3B;
  }
`;

const SocialRow = styled.div`
  display: flex;
  gap: 0.75rem;
  margin-top: 1rem;
`;

const SocialIcon = styled.a`
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.6);
  transition: all 0.2s;
  svg {
    width: 1rem;
    height: 1rem;
  }
  &:hover {
    background: #5542f6;
    color: #fff;
  }
`;

const BottomBar = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  margin-top: 2.5rem;
  padding-top: 1.25rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.35);
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 0.5rem;
  }
`;

const PaymentIcons = styled.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;
`;

const PaymentBadge = styled.span`
  background: rgba(255, 255, 255, 0.08);
  padding: 0.25rem 0.625rem;
  border-radius: 0.375rem;
  font-size: 0.7rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.5);
  letter-spacing: 0.5px;
`;

export default function Footer() {
  return (
    <FooterWrapper>
      <Center>
        <FooterGrid>
          <FooterCol>
            <FooterLogo>Ecommerce</FooterLogo>
            <FooterText>
              Sua loja de eletrônicos com os melhores preços e produtos das marcas mais desejadas do mercado.
            </FooterText>
            <SocialRow>
              <SocialIcon href="#" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </SocialIcon>
              <SocialIcon href="#" aria-label="Twitter">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </SocialIcon>
              <SocialIcon href="#" aria-label="YouTube">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </SocialIcon>
            </SocialRow>
          </FooterCol>
          <FooterCol>
            <FooterTitle>Navegação</FooterTitle>
            <FooterLink href="/">Home</FooterLink>
            <FooterLink href="/products">Todos os Produtos</FooterLink>
            <FooterLink href="/categories">Categorias</FooterLink>
            <FooterLink href="/cart">Carrinho</FooterLink>
          </FooterCol>
          <FooterCol>
            <FooterTitle>Categorias</FooterTitle>
            <FooterLink href="/categories">Notebooks</FooterLink>
            <FooterLink href="/categories">Smartphones</FooterLink>
            <FooterLink href="/categories">Tablets</FooterLink>
            <FooterLink href="/categories">Fones de Ouvido</FooterLink>
          </FooterCol>
          <FooterCol>
            <FooterTitle>Atendimento</FooterTitle>
            <FooterLink href="#">Central de Ajuda</FooterLink>
            <FooterLink href="#">Trocas e Devoluções</FooterLink>
            <FooterLink href="#">Rastreio de Pedido</FooterLink>
            <FooterLink href="#">Fale Conosco</FooterLink>
          </FooterCol>
        </FooterGrid>
        <BottomBar>
          <span>&copy; 2024 Ecommerce. Todos os direitos reservados.</span>
          <PaymentIcons>
            <PaymentBadge>VISA</PaymentBadge>
            <PaymentBadge>MASTERCARD</PaymentBadge>
            <PaymentBadge>PIX</PaymentBadge>
            <PaymentBadge>BOLETO</PaymentBadge>
          </PaymentIcons>
        </BottomBar>
      </Center>
    </FooterWrapper>
  );
}
