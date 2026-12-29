import Header from "@/components/Header";
import Center from "@/components/Center";
import Footer from "@/components/Footer";
import { styled, css } from "styled-components";
import { useContext, useEffect, useState } from "react";
import { CartContext } from "@/components/CartContext";
import { FavoritesContext } from "@/components/FavoritesContext";
import axios from "axios";
import Button from "@/components/Button";
import ShippingCalculator from "@/components/ShippingCalculator";

const PageLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 2rem;
  margin-top: 2rem;
  padding-bottom: 3rem;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const MainContent = styled.div``;

const Sidebar = styled.div``;

const Box = styled.div`
  background-color: #fff;
  border-radius: 0.75rem;
  padding: 1.5rem;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
`;

const SidebarBox = styled(Box)`
  position: sticky;
  top: 5rem;
`;

const SidebarTitle = styled.h3`
  font-size: 1rem;
  margin: 0 0 1rem 0;
  color: #1E1E1E;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  svg {
    width: 1.1rem;
    height: 1.1rem;
    color: #ff4b6e;
  }
`;

const FavItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.625rem 0;
  border-top: 1px solid rgba(0,0,0,0.06);
  &:first-of-type {
    border-top: none;
  }
`;

const FavImg = styled.div`
  width: 3rem;
  height: 3rem;
  border-radius: 0.5rem;
  background: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  overflow: hidden;
  img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
`;

const FavInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

const FavName = styled.div`
  font-size: 0.8rem;
  color: #1E1E1E;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const FavPrice = styled.div`
  font-size: 0.75rem;
  color: #66615A;
  margin-top: 0.125rem;
`;

const FavAddBtn = styled.button`
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 0.375rem;
  border: none;
  background: rgba(85, 66, 246, 0.1);
  color: #B88A3B;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: all 0.2s;
  svg { width: 0.875rem; height: 0.875rem; }
  &:hover {
    background: #B88A3B;
    color: #fff;
  }
`;

const EmptySidebar = styled.div`
  text-align: center;
  padding: 1rem 0;
  color: #bbb;
  font-size: 0.85rem;
`;

const ProductInfoCell = styled.td`
  padding: 0.75rem 0;
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const ProductImageBox = styled.div`
  width: 4rem;
  height: 4rem;
  padding: 0.25rem;
  border: 1px solid rgba(0, 0, 0, 0.06);
  border-radius: 0.625rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fafafa;
  flex-shrink: 0;
  img {
    max-width: 3.25rem;
    max-height: 3.25rem;
    object-fit: contain;
  }
`;

const ProductName = styled.span`
  font-size: 0.9rem;
  color: #1E1E1E;
`;

const QuantityLabel = styled.span`
  padding: 0 0.75rem;
  display: inline-block;
  min-width: 1.5rem;
  text-align: center;
  font-weight: 600;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  th {
    text-align: left;
    text-transform: uppercase;
    color: #aaa;
    font-weight: 600;
    font-size: 0.7rem;
    padding-bottom: 0.75rem;
  }
  td {
    border-top: 1px solid rgba(0, 0, 0, 0.06);
    padding: 0.5rem 0;
    vertical-align: middle;
  }
`;

const QtyBtn = styled.button`
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 0.375rem;
  border: 1px solid #ddd;
  background: #fff;
  color: #1E1E1E;
  font-size: 0.9rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s;
  &:hover {
    border-color: #B88A3B;
    color: #B88A3B;
  }
`;

const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.25rem 0 0.5rem;
  border-top: 2px solid #1E1E1E;
  margin-top: 0.5rem;
`;

const TotalLabel = styled.span`
  font-size: 1rem;
  font-weight: 600;
  color: #1E1E1E;
`;

const TotalValue = styled.span`
  font-size: 1.5rem;
  font-weight: 700;
  color: #1E1E1E;
`;

const EmptyCart = styled.div`
  text-align: center;
  padding: 4rem 0;
  color: #aaa;
  svg {
    width: 4rem;
    height: 4rem;
    margin-bottom: 1rem;
    color: #ddd;
  }
  h3 { color: #66615A; margin: 0 0 0.5rem; }
  p { font-size: 0.9rem; }
`;

const ActionRow = styled.div`
  display: flex;
  gap: 0.75rem;
  margin-top: 1.25rem;
`;

const CheckoutBtn = styled.button`
  flex: 1;
  padding: 0.875rem;
  background: #B88A3B;
  color: #fff;
  border: none;
  border-radius: 0.625rem;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
  &:hover { background: #4432d6; }
`;

const ClearBtn = styled.button`
  padding: 0.875rem 1.25rem;
  background: #fff;
  color: #66615A;
  border: 1px solid #ddd;
  border-radius: 0.625rem;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.2s;
  &:hover { border-color: #ff4b6e; color: #ff4b6e; }
`;

export default function CartPage() {
  const { cartProducts, addProduct, removeProduct, clearCart } = useContext(CartContext);
  const { favorites } = useContext(FavoritesContext);
  const [products, setProducts] = useState([]);
  const [favProducts, setFavProducts] = useState([]);

  useEffect(() => {
    if (cartProducts.length > 0) {
      const uniqueIds = [...new Set(cartProducts)];
      axios.post("/api/cart", { ids: uniqueIds }).then((r) => setProducts(r.data));
    } else {
      setProducts([]);
    }
  }, [cartProducts]);

  useEffect(() => {
    if (favorites.length > 0) {
      axios.post("/api/cart", { ids: favorites }).then((r) => setFavProducts(r.data));
    } else {
      setFavProducts([]);
    }
  }, [favorites]);

  let total = 0;
  for (const productId of cartProducts) {
    const p = products.find((p) => p._id === productId);
    if (p) total += p.price;
  }

  return (
    <>
      <Header />
      <Center>
        <h1 style={{ fontSize: '1.75rem', margin: '2rem 0 0' }}>Carrinho</h1>
        <PageLayout>
          <MainContent>
            {!cartProducts?.length ? (
              <Box>
                <EmptyCart>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
                  </svg>
                  <h3>Seu carrinho está vazio</h3>
                  <p>Adicione produtos para começar a comprar.</p>
                </EmptyCart>
              </Box>
            ) : (
              <Box>
                <Table>
                  <thead>
                    <tr>
                      <th>Produto</th>
                      <th>Qtd</th>
                      <th>Preço</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => {
                      const quantity = cartProducts.filter((id) => id === product._id).length;
                      return (
                        <tr key={product._id}>
                          <ProductInfoCell as="td">
                            <ProductImageBox>
                              {product.images?.[0] ? (
                                <img src={product.images[0]} alt={product.title} />
                              ) : (
                                <img src="https://via.placeholder.com/60x60?text=?" alt={product.title} />
                              )}
                            </ProductImageBox>
                            <ProductName>{product.title}</ProductName>
                          </ProductInfoCell>
                          <td>
                            <QtyBtn onClick={() => removeProduct(product._id)}>-</QtyBtn>
                            <QuantityLabel>{quantity}</QuantityLabel>
                            <QtyBtn onClick={() => addProduct(product._id)}>+</QtyBtn>
                          </td>
                          <td style={{ fontWeight: 600 }}>
                            R$ {(product.price * quantity).toLocaleString("pt-BR")}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </Table>
                <TotalRow>
                  <TotalLabel>Total</TotalLabel>
                  <TotalValue>R$ {total.toLocaleString("pt-BR")}</TotalValue>
                </TotalRow>
                <ActionRow>
                  <CheckoutBtn>Finalizar Compra</CheckoutBtn>
                  <ClearBtn onClick={clearCart}>Limpar</ClearBtn>
                </ActionRow>
              </Box>
              <ShippingCalculator />
            )}
          </MainContent>
          <Sidebar>
            <SidebarBox>
              <SidebarTitle>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
                </svg>
                Seus Favoritos
              </SidebarTitle>
              {!favProducts.length ? (
                <EmptySidebar>Nenhum favorito salvo</EmptySidebar>
              ) : (
                favProducts.map(p => (
                  <FavItem key={p._id}>
                    <FavImg>
                      {p.images?.[0] ? <img src={p.images[0]} alt={p.title} /> : null}
                    </FavImg>
                    <FavInfo>
                      <FavName>{p.title}</FavName>
                      <FavPrice>R$ {p.price.toLocaleString("pt-BR")}</FavPrice>
                    </FavInfo>
                    <FavAddBtn onClick={() => addProduct(p._id)} title="Adicionar ao carrinho">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                        <path fillRule="evenodd" d="M12 3.75a.75.75 0 01.75.75v6.75h6.75a.75.75 0 010 1.5h-6.75v6.75a.75.75 0 01-1.5 0v-6.75H4.5a.75.75 0 010-1.5h6.75V4.5a.75.75 0 01.75-.75z" clipRule="evenodd" />
                      </svg>
                    </FavAddBtn>
                  </FavItem>
                ))
              )}
            </SidebarBox>
          </Sidebar>
        </PageLayout>
      </Center>
      <Footer />
    </>
  );
}
